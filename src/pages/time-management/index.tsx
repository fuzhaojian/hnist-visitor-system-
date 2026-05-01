import React, { useState, useEffect, useMemo } from 'react';
import { Card, Form, Input, Button, Table, Pagination, message, DatePicker } from 'antd';
import { SearchOutlined, DownloadOutlined, ReloadOutlined } from '@ant-design/icons';
import { getUserRecordList, type UserQueryParams } from '@/api/modules/setting/record';
import styles from './time-management.module.scss';

const { RangePicker } = DatePicker;

// 时间记录接口定义
interface TimeRecord {
    id: number;
    name: string;
    startTime: string;
    endTime: string;
    duration: string;
    purpose: string;
    status: string;
}

const TimeManagementPage: React.FC = () => {
    // 表单实例
    const [form] = Form.useForm();

    // 状态管理
    const [allData, setAllData] = useState<TimeRecord[]>([]);
    const [filteredData, setFilteredData] = useState<TimeRecord[]>([]);
    const [loading, setLoading] = useState(false);
    const [current, setCurrent] = useState(1);
    const [pageSize] = useState(7); // 每页显示7条记录

    // 页面加载时获取数据
    useEffect(() => {
        fetchList();
    }, []);

    // 计算当前页显示的数据
    const currentData = useMemo(() => {
        const start = (current - 1) * pageSize;
        const end = start + pageSize;
        return filteredData.slice(start, end);
    }, [filteredData, current, pageSize]);

    // 总数量
    const total = useMemo(() => filteredData.length, [filteredData]);

    // 获取列表数据
    const fetchList = async (params?: Partial<UserQueryParams>) => {
        setLoading(true);
        try {
            const res = await getUserRecordList(params || {});
            console.log('后端返回数据:', res);

            // 获取数据列表 - 支持多种数据结构
            let dataList = null;
            const response = res as any;

            // 情况1: res.data.list
            if (response?.data?.list && Array.isArray(response.data.list)) {
                dataList = response.data.list;
            }
            // 情况2: res.page.list
            else if (response?.page?.list && Array.isArray(response.page.list)) {
                dataList = response.page.list;
            }
            // 情况3: res.list
            else if (response?.list && Array.isArray(response.list)) {
                dataList = response.list;
            }
            // 情况4: res 本身就是数组
            else if (Array.isArray(response)) {
                dataList = response;
            }

            console.log('获取到的数据:', dataList);

            // 将后端数据映射为时间管理表格式
            if (dataList && dataList.length > 0) {
                const formattedData: TimeRecord[] = dataList.map((item: Record<string, unknown>) => {
                    const startTime = item.createTime || item.inTime || item.startTime || new Date().toLocaleString('zh-CN');
                    const endTime = item.outTime || item.endTime || startTime;

                    // 计算持续时间
                    const start = new Date(String(startTime));
                    const end = new Date(String(endTime));
                    const durationMs = end.getTime() - start.getTime();
                    const durationHours = Math.round(durationMs / (1000 * 60 * 60));

                    return {
                        id: item.userId || item.id || Math.floor(Math.random() * 10000),
                        name: item.realName || item.username || item.userName || item.name || '未知',
                        startTime: startTime,
                        endTime: endTime,
                        duration: durationHours > 0 ? `${durationHours}小时` : '1小时',
                        purpose: item.purpose || item.reason || '访问校园',
                        status: item.status === 1 ? '已通过' : item.status === 0 ? '待审核' : '已完成'
                    };
                });

                console.log('格式化后的数据:', formattedData);
                setAllData(formattedData);
                setFilteredData(formattedData);
            } else {
                setAllData([]);
                setFilteredData([]);
            }
        } catch (err) {
            console.error('查询失败:', err);
            message.error('查询失败，请稍后重试');
        } finally {
            setLoading(false);
        }
    };

    // 刷新按钮点击事件 - 从API获取最新数据
    const handleRefresh = () => {
        setCurrent(1);
        form.resetFields();
        fetchList({});
        message.success('数据已刷新');
    };

    // 查询按钮点击事件 - 只在当前数据中筛选
    const handleQuery = () => {
        setCurrent(1);
        const formValues = form.getFieldsValue();

        // 执行筛选逻辑
        const filtered = allData.filter((item) => {
            // 姓名筛选
            if (formValues.name && !item.name?.includes(formValues.name)) {
                return false;
            }
            // 日期范围筛选
            if (formValues.dateRange && formValues.dateRange.length === 2) {
                const startDate = formValues.dateRange[0].format('YYYY-MM-DD');
                const endDate = formValues.dateRange[1].format('YYYY-MM-DD');
                const itemDate = item.startTime.split(' ')[0];
                if (itemDate < startDate || itemDate > endDate) {
                    return false;
                }
            }
            return true;
        });

        setFilteredData(filtered);
        message.success(`筛选完成，共找到 ${filtered.length} 条记录`);
    };

    // 生成数据报表
    const handleExport = () => {
        const headers = ['姓名', '开始时间', '结束时间', '持续时间', '来访事由', '状态'];
        const rows = filteredData.map(item => [
            item.name,
            item.startTime,
            item.endTime,
            item.duration,
            item.purpose,
            item.status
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
        link.setAttribute('download', `时间管理表_${new Date().toISOString().slice(0, 10)}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        message.success('报表导出成功');
    };

    // 表格列配置
    const columns = [
        { title: '姓名', dataIndex: 'name', key: 'name' },
        { title: '开始时间', dataIndex: 'startTime', key: 'startTime' },
        { title: '结束时间', dataIndex: 'endTime', key: 'endTime' },
        { title: '持续时间', dataIndex: 'duration', key: 'duration' },
        { title: '来访事由', dataIndex: 'purpose', key: 'purpose' },
        { title: '状态', dataIndex: 'status', key: 'status' }
    ];

    return (
        <div>
            <Card className={styles.pageCard}>
                {/* 页面标题 */}
                <h2 className={styles.pageTitle}>时间管理表</h2>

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

                    <Form.Item name="dateRange" label="选择日期">
                        <RangePicker
                            format="YYYY-MM-DD"
                            placeholder={['开始日期', '结束日期']}
                        />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" icon={<SearchOutlined />}>
                            查询
                        </Button>
                        <Button type="default" onClick={handleRefresh} icon={<ReloadOutlined />} style={{ marginLeft: 8 }}>
                            刷新数据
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
                    locale={{
                        emptyText: (
                            <div style={{ padding: '50px 0', color: '#999' }}>
                                暂无时间记录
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

export default TimeManagementPage;