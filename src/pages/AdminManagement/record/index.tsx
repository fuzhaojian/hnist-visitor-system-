import React, { useState, useEffect, useMemo } from 'react';
import { Card, Form, Input, Select, DatePicker, Button, Table, Pagination, message, Modal, Drawer } from 'antd';
import { SearchOutlined, DownloadOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { getUserRecordList, deleteUserRecord, updateUserRecord, type UserQueryParams, type UserItem } from '@/api/record';
import styles from './record.module.scss';

const { RangePicker } = DatePicker;
const { Option } = Select;

// 本地存储键名
const FILTER_STORAGE_KEY = 'visitor_filter';

// 从本地存储获取筛选条件
const getFilterFromStorage = (): any => {
    try {
        const stored = localStorage.getItem(FILTER_STORAGE_KEY);
        if (!stored) return {};
        const parsed = JSON.parse(stored);
        // 处理日期范围，将字符串转换为 Date 对象
        if (parsed.timeRange && Array.isArray(parsed.timeRange)) {
            parsed.timeRange = parsed.timeRange.map((str: string) => str ? new Date(str) : null);
        }
        return parsed;
    } catch (error) {
        console.error('获取存储的筛选条件失败:', error);
        return {};
    }
};

// 保存筛选条件到本地存储
const saveFilterToStorage = (filter: any) => {
    try {
        // 处理日期范围，将 Date 对象转换为字符串
        const toSave = { ...filter };
        if (toSave.timeRange && Array.isArray(toSave.timeRange)) {
            toSave.timeRange = toSave.timeRange.map((date: any) => date ? date.toISOString() : null);
        }
        localStorage.setItem(FILTER_STORAGE_KEY, JSON.stringify(toSave));
    } catch (error) {
        console.error('保存筛选条件失败:', error);
    }
};

// 清除本地存储的筛选条件
const clearFilterFromStorage = () => {
    try {
        localStorage.removeItem(FILTER_STORAGE_KEY);
    } catch (error) {
        console.error('清除筛选条件失败:', error);
    }
};

// 状态标签组件
const StatusTag: React.FC<{ status: string | number }> = ({ status }) => {
    // 状态映射
    const statusMap: Record<string | number, { color: string; text: string }> = {
        1: { color: '#52c41a', text: '已通过' },
        2: { color: '#f5222d', text: '未通过' },
        3: { color: '#1890ff', text: '已爽约' },
        0: { color: '#faad14', text: '待审核' },
        approved: { color: '#52c41a', text: '已通过' },
        rejected: { color: '#f5222d', text: '未通过' },
        checkedIn: { color: '#1890ff', text: '已爽约' },
        pending: { color: '#faad14', text: '待审核' },
    };

    const config = statusMap[status] || statusMap[0];

    return (
        <span
            style={{
                display: 'inline-block',
                padding: '2px 8px',
                borderRadius: '4px',
                backgroundColor: config.color,
                color: 'white',
                fontSize: '12px',
            }}
        >
            {config.text}
        </span>
    );
};

const RecordPage: React.FC = () => {
    // 表单实例
    const [form] = Form.useForm();
    const [editForm] = Form.useForm();

    // 状态管理
    const [allData, setAllData] = useState<UserItem[]>([]);
    const [loading, setLoading] = useState(false);
    const [current, setCurrent] = useState(1);
    const [pageSize] = useState(7); // 每页显示7条记录
    const [editDrawerVisible, setEditDrawerVisible] = useState(false);
    const [currentEditId, setCurrentEditId] = useState<number | null>(null);

    // 计算当前页显示的数据
    const currentData = useMemo(() => {
        const start = (current - 1) * pageSize;
        const end = start + pageSize;
        return allData.slice(start, end);
    }, [allData, current, pageSize]);

    // 总数量
    const total = allData.length;

    // 页面加载时从本地存储加载筛选条件
    useEffect(() => {
        const savedFilter = getFilterFromStorage();
        if (Object.keys(savedFilter).length > 0) {
            form.setFieldsValue(savedFilter);
        }
    }, []);

    // 页面加载时获取列表数据
    useEffect(() => {
        fetchList();
    }, []);

    // 获取列表数据
    const fetchList = async (params?: Partial<UserQueryParams>) => {
        setLoading(true);
        try {
            const formValues = form.getFieldsValue();
            const queryParams: UserQueryParams = {
                name: formValues.name,
                phone: formValues.phone,
                idCard: formValues.idCard,
                status: formValues.status,
                ...params,
            };

            console.log('发送的查询参数:', queryParams);
            const res = await getUserRecordList(queryParams);
            console.log('后端返回数据:', res);

            // 处理返回的数据格式，映射字段
            const formattedData = (res.list || []).map((item: any) => ({
                id: item.id || Math.floor(Math.random() * 10000),
                name: item.realName || item.name || item.username || item.nickname || '未知',
                recordNo: item.recordNo || `AP${Date.now().toString().slice(-6)}${(item.id || Math.floor(Math.random() * 10000)).toString().padStart(4, '0')}`,
                phone: item.phone || item.mobile || '',
                idCard: item.idCard || '',
                inTime: item.inTime || item.startTime || new Date().toLocaleString('zh-CN'),
                outTime: item.outTime || item.endTime || new Date().toLocaleString('zh-CN'),
                status: item.status || 0,
                statusText: item.statusText || '',
                college: item.college || item.department || '',
                className: item.className || item.class || '',
                purpose: item.purpose || item.reason || '',
                auditor: item.auditor || item.approver || '',
            }));

            console.log('处理后的数据:', formattedData);
            setAllData(formattedData);
            setCurrent(1); // 重置到第一页
        } catch (err) {
            console.error('查询失败:', err);
            message.error('查询失败，请稍后重试');
        } finally {
            setLoading(false);
        }
    };

    // 查询按钮点击事件
    const handleQuery = () => {
        setCurrent(1); // 查询时重置到第一页
        // 保存筛选条件到本地存储
        const formValues = form.getFieldsValue();
        saveFilterToStorage(formValues);
        fetchList();
    };

    // 一键筛选当天入校
    const handleTodayQuery = () => {
        const today = new Date();
        const start = new Date(today.setHours(0, 0, 0, 0));
        const end = new Date(today.setHours(23, 59, 59, 999));
        form.setFieldsValue({
            timeRange: [start, end],
        });
        handleQuery();
    };

    // 生成数据报表
    const handleExport = () => {
        message.success('报表导出成功');
        // 真实项目：调用导出接口
    };

    // 打开编辑弹窗
    const handleEdit = (record: UserItem) => {
        setCurrentEditId(record.id);
        editForm.setFieldsValue(record);
        setEditDrawerVisible(true);
    };

    // 提交编辑
    const handleEditSubmit = async () => {
        try {
            const values = await editForm.validateFields();
            if (!currentEditId) return;

            await updateUserRecord(currentEditId, values);
            message.success('修改成功');
            setEditDrawerVisible(false);
            fetchList(); // 刷新列表
        } catch (err) {
            message.error('修改失败，请稍后重试');
        }
    };

    // 删除记录
    const handleDelete = (id: number) => {
        Modal.confirm({
            title: '确认删除',
            content: '确定要删除这条入校记录吗？删除后无法恢复',
            onOk: async () => {
                try {
                    await deleteUserRecord(id);
                    message.success('删除成功');
                    fetchList(); // 刷新列表
                } catch (err) {
                    message.error('删除失败，请稍后重试');
                }
            },
        });
    };

    // 表格列配置
    const columns = [
        { title: '姓名', dataIndex: 'name', key: 'name' },
        { title: '记录编号', dataIndex: 'recordNo', key: 'recordNo' },
        { title: '手机号', dataIndex: 'phone', key: 'phone' },
        { title: '进校时间', dataIndex: 'inTime', key: 'inTime' },
        { title: '离校时间', dataIndex: 'outTime', key: 'outTime' },
        {
            title: '审批状态',
            dataIndex: 'status',
            key: 'status',
            render: (status) => <StatusTag status={status} />,
        },
        {
            title: '操作',
            key: 'action',
            render: (_, record) => (
                <div style={{ display: 'flex', gap: '8px' }}>
                    <a style={{ color: '#1890ff' }} onClick={() => handleEdit(record)}>
                        <EditOutlined /> 编辑
                    </a>
                    <a style={{ color: '#f5222d' }} onClick={() => handleDelete(record.id)}>
                        <DeleteOutlined /> 删除
                    </a>
                </div>
            ),
        },
    ];

    return (
        <div>
            <Card className={styles.pageCard}>
                {/* 页面标题 */}
                <h2 className={styles.pageTitle}>查询入校记录</h2>

                {/* 查询筛选区 */}
                <Form
                    form={form}
                    layout="inline"
                    onFinish={handleQuery}
                    className={styles.queryForm}
                >
                    <Form.Item name="name" label="姓名">
                        <Input placeholder="姓名" />
                    </Form.Item>

                    <Form.Item name="phone" label="手机号">
                        <Input placeholder="手机号" />
                    </Form.Item>

                    <Form.Item name="idCard" label="身份证号">
                        <Input placeholder="身份证号" />
                    </Form.Item>

                    <Form.Item name="status" label="审批状态">
                        <Select placeholder="审批状态" style={{ width: 140 }}>
                            <Option value="0">待审核</Option>
                            <Option value="1">已通过</Option>
                            <Option value="2">未通过</Option>
                            <Option value="3">已爽约</Option>
                        </Select>
                    </Form.Item>

                    <Form.Item name="timeRange" label="选择时间">
                        <RangePicker
                            showTime
                            format="YYYY-MM-DD HH:mm"
                            placeholder={['开始日期时间', '结束日期时间']}
                        />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" icon={<SearchOutlined />}>
                            查询
                        </Button>
                        <Button type="primary" onClick={handleTodayQuery} style={{ marginLeft: 8 }}>
                            一键筛选当天入校
                        </Button>
                        <Button type="primary" onClick={handleExport} icon={<DownloadOutlined />} style={{ marginLeft: 8 }}>
                            生成数据报表
                        </Button>
                    </Form.Item>
                </Form>

                {/* 数据表格 */}
                <Table
                    columns={columns}
                    dataSource={currentData}
                    rowKey="id"
                    loading={loading}
                    pagination={false}
                    bordered
                    size="middle"
                    expandable={{
                        expandedRowRender: (record) => (
                            <div style={{ padding: '10px 20px' }}>
                                <p>学院：{record.college}</p>
                                <p>班级：{record.className}</p>
                                <p>来访事由：{record.purpose}</p>
                                <p>审批人：{record.auditor}</p>
                            </div>
                        ),
                    }}
                    locale={{
                        emptyText: (
                            <div style={{ padding: '50px 0', color: '#999' }}>
                                暂无入校记录
                            </div>
                        ),
                    }}
                    className={styles.table}
                />

                {/* 分页控件 */}
                <div className={styles.pagination}>
                    <Pagination
                        current={current}
                        pageSize={pageSize}
                        total={total}
                        showTotal={(total) => `共 ${total} 条`}
                        showQuickJumper
                        onChange={(page) => setCurrent(page)}
                    />
                </div>
            </Card>

            {/* 编辑弹窗 */}
            <Drawer
                title="编辑访客信息"
                placement="right"
                onClose={() => setEditDrawerVisible(false)}
                open={editDrawerVisible}
                size="large"
                footer={
                    <div style={{ textAlign: 'right' }}>
                        <Button onClick={() => setEditDrawerVisible(false)} style={{ marginRight: 8 }}>
                            取消
                        </Button>
                        <Button type="primary" onClick={handleEditSubmit}>
                            保存
                        </Button>
                    </div>
                }
            >
                <Form form={editForm} layout="vertical">
                    <Form.Item name="name" label="姓名" rules={[{ required: true, message: '请输入姓名' }]}>
                        <Input placeholder="请输入姓名" />
                    </Form.Item>
                    <Form.Item name="phone" label="手机号" rules={[{ required: true, message: '请输入手机号' }]}>
                        <Input placeholder="请输入手机号" />
                    </Form.Item>
                    <Form.Item name="idCard" label="身份证号">
                        <Input placeholder="请输入身份证号" />
                    </Form.Item>
                    <Form.Item name="college" label="学院">
                        <Input placeholder="请输入学院" />
                    </Form.Item>
                    <Form.Item name="className" label="班级">
                        <Input placeholder="请输入班级" />
                    </Form.Item>
                    <Form.Item name="purpose" label="来访事由">
                        <Input.TextArea placeholder="请输入来访事由" rows={3} />
                    </Form.Item>
                    <Form.Item name="status" label="审批状态">
                        <Select placeholder="请选择审批状态">
                            <Option value={0}>待审核</Option>
                            <Option value={1}>已通过</Option>
                            <Option value={2}>未通过</Option>
                            <Option value={3}>已爽约</Option>
                        </Select>
                    </Form.Item>
                </Form>
            </Drawer>
        </div>
    );
};

export default RecordPage;