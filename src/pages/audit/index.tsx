import { useState, useEffect } from 'react';
import {
  Card,
  Table,
  Tag,
  Button,
  Space,
  Form,
  Input,
  message,
  Modal,
} from 'antd';
import styles from './index.module.scss';
import { getAuditList, approveAudit, rejectAudit, getAuditDetail, batchApproveAudit } from '@/api/modules/auidt/audit';
import { authLogin } from '@/api/modules/auidt/auth';
import type { VisitorRecord, AuditParams } from '@/api/modules/auidt/audit';

const AUDIT_STATUS_STORAGE_KEY = 'audit_status_cache';

const AuditPage = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<VisitorRecord[]>([]);
  const [total, setTotal] = useState(0);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
  });
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [selectedRecord, setSelectedRecord] = useState<VisitorRecord | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 从 localStorage 读取状态缓存
  const getStatusCache = (): Record<number, number> => {
    try {
      const cache = localStorage.getItem(AUDIT_STATUS_STORAGE_KEY);
      return cache ? JSON.parse(cache) : {};
    } catch {
      return {};
    }
  };

  // 保存状态到 localStorage
  const saveStatusCache = (id: number, status: number) => {
    try {
      const cache = getStatusCache();
      cache[id] = status;
      localStorage.setItem(AUDIT_STATUS_STORAGE_KEY, JSON.stringify(cache));
    } catch (error) {
      console.error('保存状态缓存失败:', error);
    }
  };

  // 应用缓存状态到数据
  const applyStatusCache = (list: VisitorRecord[]): VisitorRecord[] => {
    const cache = getStatusCache();
    return list.map(item => ({
      ...item,
      status: cache[item.id] !== undefined ? cache[item.id] : item.status
    }));
  };

  // 获取审核列表
  const fetchData = async (params?: AuditParams) => {
    setLoading(true);
    try {
      console.log('fetchData 被调用，当前页码:', pagination.current, '参数:', params);
      const result = await getAuditList({
        ...params,
        pageNum: pagination.current,
        pageSize: pagination.pageSize,
      });
      console.log('API 返回结果:', result);

      // 尝试多种可能的数据结构
      let list = null;
      let totalCount = 0;

      if (result.data && result.data.page && result.data.page.list) {
        list = result.data.page.list;
        totalCount = result.data.page.total;
      } else if (result.data && result.data.page && result.data.page.records) {
        list = result.data.page.records;
        totalCount = result.data.page.total;
      } else if (result.data && result.data.list) {
        list = result.data.list;
        totalCount = result.data.total;
      } else if (result.page && result.page.list) {
        list = result.page.list;
        totalCount = result.page.total;
      } else if (result.page && result.page.records) {
        list = result.page.records;
        totalCount = result.page.total;
      } else if (result.list) {
        list = result.list;
        totalCount = result.total;
      } else {
        console.log('无法识别的数据结构:', result);
      }

      if (list) {
        console.log('获取到列表数据，条数:', list.length, '第一条数据:', list[0]);
        // 应用缓存的状态
        const listWithCache = applyStatusCache(list);
        setData(listWithCache);
        setTotal(totalCount);
      }
    } catch (error) {
      console.error('获取数据失败:', error);
      message.error('获取数据失败');
    } finally {
      setLoading(false);
    }
  };

  // 自动登录
  const autoLogin = async () => {
    try {
      console.log('正在自动登录...');
      const result = await authLogin({
        username: 'admin',
        password: 'admin',
      });
      console.log('登录成功:', result);

      // 尝试多种可能的数据结构
      let token = null;
      if (result.accessToken) {
        token = result.accessToken;
      } else if (result.data && result.data.accessToken) {
        token = result.data.accessToken;
      } else if (result.data && result.data.token) {
        token = result.data.token;
      } else if (result.token) {
        token = result.token;
      }

      // 保存 token 到 localStorage
      if (token) {
        localStorage.setItem('token', token);
        message.success('自动登录成功');
        return true;
      }
      console.log('未找到 token，响应结构:', result);
      return false;
    } catch (error) {
      console.error('自动登录失败:', error);
      message.error('自动登录失败');
      return false;
    }
  };

  // 初始加载
  useEffect(() => {
    const init = async () => {
      // 检查是否已有 token
      let token = localStorage.getItem('token');
      if (!token) {
        // 使用固定的测试 token
        token = '9881af8897c4d79b0553ebffc12f73f7';
        localStorage.setItem('token', token);
        console.log('已设置测试 token');
      }
      // 获取数据
      fetchData();
    };
    init();
  }, [pagination.current, pagination.pageSize]);

  const getStatusTag = (status: number) => {
    const statusMap: Record<number, { color: string; text: string }> = {
      0: { color: 'default', text: '未开始' },
      1: { color: 'warning', text: '待审核' },
      2: { color: 'success', text: '已通过' },
      3: { color: 'error', text: '已拒绝' },
      4: { color: 'processing', text: '已预约' },
    };
    const config = statusMap[status] || { color: 'default', text: `状态${status}` };
    return <Tag color={config.color}>{config.text}</Tag>;
  };

  const handleSearch = async (values: any) => {
    const params: AuditParams = {};

    if (values.name) {
      params.realName = values.name;
    }
    if (values.phone) {
      params.phone = values.phone;
    }

    setPagination({ ...pagination, current: 1 });
    await fetchData(params);
  };

  // 单个审批通过
  const handleApprove = (record: VisitorRecord) => {
    Modal.confirm({
      title: '确认通过',
      content: `确定要通过 ${record.realName} 的入校申请吗？`,
      onOk: async () => {
        try {
          console.log('开始审批，记录ID:', record.id, '类型:', typeof record.id);
          await approveAudit(record.id);
          message.success('审批通过');
          console.log('审批成功，更新本地状态和缓存');
          // 保存到 localStorage
          saveStatusCache(record.id, 2);
          // 更新本地数据状态（因为Mock服务器不会真正更新数据）
          setData(prevData =>
            prevData.map(item =>
              item.id === record.id ? { ...item, status: 2 } : item
            )
          );
          console.log('本地状态和缓存更新完成');
        } catch (error) {
          console.error('审批失败，错误:', error);
          message.error('审批失败');
        }
      },
    });
  };

  // 单个审批拒绝
  const handleReject = (record: VisitorRecord) => {
    Modal.confirm({
      title: '确认拒绝',
      content: `确定要拒绝 ${record.realName} 的入校申请吗？`,
      onOk: async () => {
        try {
          await rejectAudit(record.id, '不符合入校条件');
          message.success('审批拒绝');
          // 保存到 localStorage
          saveStatusCache(record.id, 3);
          // 更新本地数据状态（因为Mock服务器不会真正更新数据）
          setData(prevData =>
            prevData.map(item =>
              item.id === record.id ? { ...item, status: 3 } : item
            )
          );
        } catch (error) {
          message.error('审批失败');
        }
      },
    });
  };

  // 批量审批通过
  const handleBatchApprove = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请选择要审批的记录');
      return;
    }

    Modal.confirm({
      title: '批量审批通过',
      content: `确定要通过选中的 ${selectedRowKeys.length} 条记录吗？`,
      onOk: async () => {
        try {
          await batchApproveAudit(selectedRowKeys as number[]);
          message.success('批量审批成功');
          setSelectedRowKeys([]); // 清空选择
          fetchData(); // 刷新列表
        } catch (error) {
          message.error('批量审批失败');
        }
      },
    });
  };

  const handleViewDetail = async (record: VisitorRecord) => {
    try {
      const detail = await getAuditDetail(record.id);
      setSelectedRecord(detail);
      setIsModalOpen(true);
    } catch (error) {
      message.error('获取详情失败');
    }
  };

  const handleTableChange = (newPagination: any) => {
    setPagination({
      current: newPagination.current,
      pageSize: newPagination.pageSize,
    });
  };

  // 表格选择配置
  const rowSelection = {
    selectedRowKeys,
    onChange: (newSelectedRowKeys: React.Key[]) => {
      setSelectedRowKeys(newSelectedRowKeys);
    },
    getCheckboxProps: (record: VisitorRecord) => ({
      disabled: record.status !== 1, // 只允许选择待审核的记录（status=1）
    }),
  };

  const columns = [
    {
      title: '姓名',
      dataIndex: 'realName',
      key: 'realName',
      width: 100,
    },
    {
      title: '记录编号',
      dataIndex: 'id',
      key: 'id',
      width: 180,
    },
    {
      title: '手机号',
      dataIndex: 'phone',
      key: 'phone',
      width: 130,
    },
    {
      title: '预约时间',
      dataIndex: 'appointmentTime',
      key: 'appointmentTime',
      width: 180,
    },
    {
      title: '审批状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: number) => getStatusTag(status),
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
      render: (_: unknown, record: VisitorRecord) => (
        <Space size="small">
          <Button type="link" size="small" onClick={() => handleViewDetail(record)}>
            查看
          </Button>
          {record.status === 1 && (
            <>
              <Button
                type="link"
                size="small"
                style={{ color: '#52c41a' }}
                onClick={() => handleApprove(record)}
              >
                通过
              </Button>
              <Button
                type="link"
                size="small"
                danger
                onClick={() => handleReject(record)}
              >
                拒绝
              </Button>
            </>
          )}
        </Space>
      ),
    },
  ];

  return (
    <div className={styles.auditPage}>
      <Card
        title="审核申请"
        extra={
          <Button
            type="primary"
            onClick={handleBatchApprove}
            disabled={selectedRowKeys.length === 0}
          >
            批量审批通过 ({selectedRowKeys.length})
          </Button>
        }
      >
        {/* 搜索表单 */}
        <Form
          form={form}
          layout="inline"
          onFinish={handleSearch}
          className={styles.searchForm}
        >
          <Form.Item label="姓名" name="name">
            <Input placeholder="姓名" style={{ width: 120 }} />
          </Form.Item>

          <Form.Item
            label="手机号"
            name="phone"
            rules={[
              { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号' }
            ]}
          >
            <Input placeholder="手机号" style={{ width: 130 }} />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading}>
              查询
            </Button>
          </Form.Item>
        </Form>

        {/* 数据表格 */}
        <Table
          rowSelection={rowSelection}
          columns={columns}
          dataSource={data}
          rowKey="id"
          loading={loading}
          pagination={{
            total: total,
            current: pagination.current,
            pageSize: pagination.pageSize,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (t) => `共 ${t} 条`,
          }}
          onChange={handleTableChange}
          scroll={{ x: 1000 }}
        />
      </Card>

      {/* 详情弹窗 */}
      <Modal
        title="入校登记详情"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={[
          <Button key="close" onClick={() => setIsModalOpen(false)}>
            关闭
          </Button>,
        ]}
        width={600}
      >
        {selectedRecord && (
          <div className={styles.detailContent}>
            <p><strong>姓名：</strong>{selectedRecord.realName}</p>
            <p><strong>手机号：</strong>{selectedRecord.phone}</p>
            <p><strong>身份证号：</strong>{selectedRecord.idCard}</p>
            <p><strong>预约时间：</strong>{selectedRecord.appointmentTime}</p>
            <p><strong>来访事由：</strong>{selectedRecord.reason}</p>
            <p><strong>审批状态：</strong>{getStatusTag(selectedRecord.status)}</p>
            <p><strong>创建时间：</strong>{selectedRecord.createTime}</p>
            <p><strong>备注：</strong>{selectedRecord.remark}</p>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AuditPage;
