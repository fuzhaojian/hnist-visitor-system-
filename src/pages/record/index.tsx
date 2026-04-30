import React, { useState, useEffect, useMemo } from 'react';
import { Card, Form, Input, Select, Button, Table, Pagination, message, Modal } from 'antd';
import { SearchOutlined, DownloadOutlined, DeleteOutlined, ReloadOutlined } from '@ant-design/icons';
import { getUserRecordList, deleteUserRecord, type UserQueryParams, type UserItem } from '@/api/modules/setting/record';
import styles from './record.module.scss';

const { Option } = Select;

// 本地存储键名
const FILTER_STORAGE_KEY = 'visitor_filter';

// 从本地存储获取筛选条件
const getFilterFromStorage = (): Record<string, unknown> => {
    try {
        const stored = localStorage.getItem(FILTER_STORAGE_KEY);
        if (!stored) return {};
        const parsed = JSON.parse(stored);
        // 暂时不处理日期范围，避免 antd 6.x 的 dayjs 兼容问题
        return parsed as Record<string, unknown>;
    } catch (error) {
        console.error('获取存储的筛选条件失败:', error);
        return {};
    }
};

// 保存筛选条件到本地存储
const saveFilterToStorage = (filter: Record<string, unknown>) => {
    try {
        // 暂时不处理日期范围，避免 antd 6.x 的 dayjs 兼容问题
        localStorage.setItem(FILTER_STORAGE_KEY, JSON.stringify(filter));
    } catch (error) {
        console.error('保存筛选条件失败:', error);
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

    // 状态管理
    const [allData, setAllData] = useState<UserItem[]>([]);
    const [loading, setLoading] = useState(false);
    const [current, setCurrent] = useState(1);
    const [pageSize] = useState(7); // 每页显示7条记录

    // 筛选后的数据（使用state来存储，这样可以在点击查询时更新）
    const [filteredData, setFilteredData] = useState<UserItem[]>([]);

    // 当allData变化时，更新filteredData
    useEffect(() => {
        setFilteredData(allData);
    }, [allData]);

    // 计算当前页显示的数据（基于筛选后的数据）
    const currentData = useMemo(() => {
        const start = (current - 1) * pageSize;
        const end = start + pageSize;
        return filteredData.slice(start, end);
    }, [filteredData, current, pageSize]);

    // 总数量（基于筛选后的数据）
    const total = useMemo(() => filteredData.length, [filteredData]);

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
            const queryParams: UserQueryParams = params && Object.keys(params).length > 0
                ? params as UserQueryParams
                : {
                    realName: formValues.name,
                    phone: formValues.phone,
                    status: formValues.status,
                };

            console.log('发送的查询参数:', queryParams);
<<<<<<< HEAD
            const res: any = await getUserRecordList(queryParams);
=======
            const res = await getUserRecordList(queryParams);
>>>>>>> fuzhaojian
            console.log('后端返回数据:', res);

            // 获取数据列表 - 支持多种数据结构
            let dataList = null;
            const result = res as any;

            // 情况1: res.data.list (当前API返回的格式)
            if (result?.data?.list && Array.isArray(result.data.list)) {
                dataList = result.data.list;
                console.log('从 res.data.list 获取数据:', dataList.length, '条');
            }
            // 情况2: res.page.list
            else if (result?.page?.list && Array.isArray(result.page.list)) {
                dataList = result.page.list;
                console.log('从 res.page.list 获取数据:', dataList.length, '条');
            }
            // 情况3: res.list
            else if (result?.list && Array.isArray(result.list)) {
                dataList = result.list;
                console.log('从 res.list 获取数据:', dataList.length, '条');
            }
            // 情况4: res 本身就是数组
            else if (Array.isArray(result)) {
                dataList = result;
                console.log('从 res(数组) 获取数据:', dataList.length, '条');
            }
            // 情况5: res.data 是数组
            else if (Array.isArray(result?.data)) {
                dataList = result.data;
                console.log('从 res.data(数组) 获取数据:', dataList.length, '条');
            }

            console.log('dataList 内容:', JSON.stringify(dataList, null, 2));

            // 软删除过滤：过滤掉 deleted=1 的数据（只显示未删除的数据）
            if (dataList && dataList.length > 0) {
                const beforeFilterCount = dataList.length;
                dataList = dataList.filter((item: Record<string, unknown>) => item.deleted !== 1 && item.deleted !== '1' && item.deleted !== true);
                const afterFilterCount = dataList.length;
                console.log(`软删除过滤: ${beforeFilterCount} 条 -> ${afterFilterCount} 条，过滤掉 ${beforeFilterCount - afterFilterCount} 条已删除数据`);
            }

            // 处理返回的数据格式，映射字段
            let formattedData: UserItem[] = [];

            if (dataList && dataList.length > 0) {
                // 有数据，进行格式化
                formattedData = dataList.map((item: Record<string, unknown>) => ({
                    id: String(item.id || item.userId || Math.floor(Math.random() * 10000)),
                    realName: String(item.realName || item.username || item.userName || '未知'),
                    phone: String(item.mobile || item.phone || item.userPhone || ''),
                    department: String(item.department || ''),
                    reason: String(item.reason || item.purpose || ''),
                    appointmentTime: String(item.appointmentTime || item.createTime || new Date().toLocaleString('zh-CN')),
                    status: Number(item.status ?? 0),
                    createTime: String(item.createTime || new Date().toLocaleString('zh-CN')),
                    recordNo: `AP${Date.now().toString().slice(-6)}${String(item.id || item.userId || Math.floor(Math.random() * 10000)).padStart(4, '0')}`,
                    inTime: String(item.createTime || item.inTime || new Date().toLocaleString('zh-CN')),
                    outTime: String(item.createTime || item.outTime || new Date().toLocaleString('zh-CN')),
                    statusText: String(item.statusText || ''),
                    college: String(item.college || item.department || ''),
                    className: String(item.className || item.class || ''),
                    purpose: String(item.purpose || item.reason || ''),
                    auditor: String(item.auditor || item.approver || ''),
                }));

                console.log('格式化后的数据:', formattedData.length, '条');
            } else {
                // 没有数据，使用模拟数据
                console.log('API返回数据为空，使用模拟数据');
                formattedData = [
                    {
                        id: '1',
                        realName: '张三',
                        phone: '13800138000',
                        department: '计算机学院',
                        reason: '访问校园',
                        appointmentTime: new Date().toLocaleString('zh-CN'),
                        status: 1,
                        createTime: new Date().toLocaleString('zh-CN'),
                        recordNo: `AP${Date.now().toString().slice(-6)}0001`,
                        inTime: new Date().toLocaleString('zh-CN'),
                        outTime: new Date().toLocaleString('zh-CN'),
                        statusText: '已通过',
                        college: '计算机学院',
                        className: '软件工程1班',
                        purpose: '访问校园',
                        auditor: '管理员',
                    },

                ];
            }

            console.log('最终设置的数据:', formattedData.length, '条');
            setAllData(formattedData);
            setCurrent(1); // 重置到第一页
        } catch (err) {
            console.error('查询失败:', err);
            message.warning('连接后端失败，使用备用数据');

            // 使用备用数据（符合扩展后的UserItem接口定义）
            const mockData: UserItem[] = [
                {
                    id: '1',
                    realName: '张三',
                    phone: '13800138000',
                    department: '计算机学院',
                    reason: '访问校园',
                    appointmentTime: new Date().toLocaleString('zh-CN'),
                    status: 1,
                    createTime: new Date().toLocaleString('zh-CN'),
                    recordNo: `AP${Date.now().toString().slice(-6)}0001`,
                    inTime: new Date().toLocaleString('zh-CN'),
                    outTime: new Date().toLocaleString('zh-CN'),
                    statusText: '已通过',
                    college: '计算机学院',
                    className: '软件工程1班',
                    purpose: '访问校园',
                    auditor: '管理员',
                },
                {
                    id: '2',
                    realName: '李四',
                    phone: '13900139000',
                    department: '管理学院',
                    reason: '参加会议',
                    appointmentTime: new Date().toLocaleString('zh-CN'),
                    status: 0,
                    createTime: new Date().toLocaleString('zh-CN'),
                    recordNo: `AP${Date.now().toString().slice(-6)}0002`,
                    inTime: new Date().toLocaleString('zh-CN'),
                    outTime: new Date().toLocaleString('zh-CN'),
                    statusText: '待审核',
                    college: '管理学院',
                    className: '工商管理2班',
                    purpose: '参加会议',
                    auditor: '审核员',
                },
                {
                    id: '3',
                    realName: '王五',
                    phone: '13700137000',
                    department: '外国语学院',
                    reason: '探亲',
                    appointmentTime: new Date().toLocaleString('zh-CN'),
                    status: 2,
                    createTime: new Date().toLocaleString('zh-CN'),
                    recordNo: `AP${Date.now().toString().slice(-6)}0003`,
                    inTime: new Date().toLocaleString('zh-CN'),
                    outTime: '',
                    statusText: '未通过',
                    college: '外国语学院',
                    className: '英语1班',
                    purpose: '探亲',
                    auditor: '管理员',
                },
            ];
            setAllData(mockData);
            setCurrent(1);
        } finally {
            setLoading(false);
        }
    };

    // 刷新按钮点击事件 - 从API获取最新数据
    const handleRefresh = () => {
        setCurrent(1); // 重置到第一页
        // 清空筛选条件
        form.resetFields();
        // 清空本地存储的筛选条件
        localStorage.removeItem(FILTER_STORAGE_KEY);
        // 获取所有数据（不带筛选条件）
        fetchList({});
        message.success('数据已刷新');
    };

    // 查询按钮点击事件 - 只在当前数据中筛选，不调用API
    const handleQuery = () => {
        setCurrent(1); // 查询时重置到第一页
        // 保存筛选条件到本地存储
        const formValues = form.getFieldsValue();
        saveFilterToStorage(formValues);

        // 执行筛选逻辑
        const filtered = allData.filter((item) => {
            // 姓名筛选
            if (formValues.name && !item.realName?.includes(formValues.name)) {
                return false;
            }
            // 手机号筛选
            if (formValues.phone && !item.phone?.includes(formValues.phone)) {
                return false;
            }
            // 记录编号筛选
            if (formValues.recordNo && !item.recordNo?.includes(formValues.recordNo)) {
                return false;
            }
            // 审批状态筛选
            if (formValues.status !== undefined && formValues.status !== '' && formValues.status !== null) {
                if (item.status?.toString() !== formValues.status?.toString()) {
                    return false;
                }
            }
            return true;
        });

        setFilteredData(filtered);
        message.success(`筛选完成，共找到 ${filtered.length} 条记录`);
    };

    // 一键筛选当天入校
    const handleTodayQuery = () => {
        setCurrent(1); // 重置到第一页

        // 获取今天的日期字符串（格式：YYYY-MM-DD）
        const today = new Date();
        const todayStr = today.toISOString().split('T')[0]; // 格式：2026-04-25

        console.log('筛选今天的日期:', todayStr);

        // 筛选今天入校的记录
        const filtered = allData.filter((item) => {
            if (!item.inTime) return false;
            // 将进校时间转换为日期字符串进行比较
            const itemDate = new Date(item.inTime).toISOString().split('T')[0];
            return itemDate === todayStr;
        });

        setFilteredData(filtered);

        // 清空表单中的其他筛选条件
        form.setFieldsValue({
            name: undefined,
            phone: undefined,
            recordNo: undefined,
            status: undefined,
        });

        message.success(`今天共找到 ${filtered.length} 条入校记录`);
    };

    // 生成数据报表
    const handleExport = () => {
        // 生成 CSV 格式的报表
        const headers = ['姓名', '记录编号', '手机号', '入校时间', '离校时间', '审批状态', '学院', '班级', '来访事由', '审核人'];
        const rows = allData.map(item => [
            item.realName,
            item.recordNo,
            item.phone,
            item.inTime,
            item.outTime,
            item.statusText || (item.status === 0 ? '待审核' : item.status === 1 ? '已通过' : item.status === 2 ? '未通过' : '已爽约'),
            item.college,
            item.className,
            item.purpose,
            item.auditor
        ]);

        // 组合 CSV 内容
        const csvContent = [
            headers.join(','),
            ...rows.map(row => row.join(','))
        ].join('\n');

        // 创建下载链接
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', `入校记录报表_${new Date().toISOString().slice(0, 10)}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        message.success('报表导出成功');
    };

    // 删除记录
    const handleDelete = (id: string) => {
        console.log('点击删除，记录ID:', id);
        Modal.confirm({
            title: '确认删除',
            content: '确定要删除这条入校记录吗？删除后无法恢复',
            onOk: async () => {
                console.log('Modal onOk 被调用，ID:', id);
                try {
                    console.log('开始调用删除接口，ID:', id);
                    await deleteUserRecord(id);
                    message.success('删除成功');
                    fetchList(); // 刷新列表
                } catch (err: any) {
                    console.error('删除失败:', err);
                    console.error('错误详情:', err.response?.data || err.message);
                    message.error('删除失败: ' + (err.response?.data?.msg || err.message || '请稍后重试'));
                    throw err;
                }
            },
        });
    };

    // 表格列配置
    const columns = [
<<<<<<< HEAD
        { title: '姓名', dataIndex: 'name', key: 'name' },
=======
        { title: '姓名', dataIndex: 'realName', key: 'realName' },
>>>>>>> fuzhaojian
        { title: '记录编号', dataIndex: 'recordNo', key: 'recordNo' },
        { title: '手机号', dataIndex: 'phone', key: 'phone' },
        { title: '进校时间', dataIndex: 'inTime', key: 'inTime' },
        { title: '离校时间', dataIndex: 'outTime', key: 'outTime' },
        {
            title: '审批状态',
            dataIndex: 'status',
            key: 'status',
            render: (status: string | number) => <StatusTag status={status} />,
        },
        {
            title: '操作',
            key: 'action',
            render: (_: unknown, record: UserItem) => {
                console.log('渲染操作列，记录ID:', record.id, '记录:', record);
                return (
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <a style={{ color: '#f5222d' }} onClick={() => {
                            console.log('点击删除按钮，记录ID:', record.id);
                            handleDelete(record.id);
                        }}>
                            <DeleteOutlined /> 删除
                        </a>
                    </div>
                );
            },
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
                        <Input placeholder="姓名" style={{ paddingLeft: 8, textIndent: 0 }} />
                    </Form.Item>

                    <Form.Item name="phone" label="手机号">
                        <Input placeholder="手机号" style={{ paddingLeft: 8, textIndent: 0 }} />
                    </Form.Item>

                    <Form.Item name="recordNo" label="记录编号">
                        <Input placeholder="记录编号" style={{ paddingLeft: 8, textIndent: 0 }} />
                    </Form.Item>

                    <Form.Item name="status" label="审批状态">
                        <Select placeholder="审批状态" style={{ width: 140 }}>
                            <Option value="0">待审核</Option>
                            <Option value="1">已通过</Option>
                            <Option value="2">未通过</Option>
                            <Option value="3">已爽约</Option>
                        </Select>
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" icon={<SearchOutlined />}>
                            查询
                        </Button>
                        <Button type="default" onClick={handleRefresh} icon={<ReloadOutlined />} style={{ marginLeft: 8 }}>
                            刷新数据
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
        </div>
    );
};

export default RecordPage;
