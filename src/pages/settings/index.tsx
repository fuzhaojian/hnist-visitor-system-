import { useState, useEffect } from "react";
import {
  Form,
  InputNumber,
  Button,
  message,
  Tabs,
  DatePicker,
  TimePicker,
  Input,
  Table,
  Select,
} from "antd";
import type { TabsProps } from "antd";
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";
import styles from "./index.module.scss";
import {
  getNoShowConfig,
  updateNoShowConfig,
  getSpecialDateList,
  addSpecialDate,
  deleteSpecialDate,
  type SpecialDate,
} from "@/api/modules/setting/settings";

const { RangePicker: TimeRangePicker } = TimePicker;

// 爽约设置
interface NoShowSettings {
  lateMinutes: number;
  noShowCount: number;
  blacklistDays: number;
}

const SettingsPage = () => {
  const [noShowForm] = Form.useForm();
  const [timeForm] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [timeSettings, setTimeSettings] = useState<SpecialDate[]>([]);
  const [timeLoading, setTimeLoading] = useState(false);

  // 加载爽约设置
  useEffect(() => {
    loadNoShowConfig();
  }, []);

  // 加载特殊日期设置
  useEffect(() => {
    loadSpecialDateList();
  }, []);

  const loadNoShowConfig = async () => {
    try {
      const config = await getNoShowConfig();
      noShowForm.setFieldsValue({
        lateMinutes: config.threshold,
        noShowCount: config.threshold,
        blacklistDays: config.blacklistDays,
      });
    } catch (error) {
      console.error("加载爽约设置失败:", error);
    }
  };

  const loadSpecialDateList = async () => {
    setTimeLoading(true);
    try {
      const result = await getSpecialDateList();
      setTimeSettings(result.list || []);
    } catch (error) {
      console.error("加载特殊日期设置失败:", error);
      message.error("加载特殊日期设置失败");
    } finally {
      setTimeLoading(false);
    }
  };

  // 保存爽约设置
  const handleSaveNoShow = async (values: NoShowSettings) => {
    setLoading(true);
    try {
      await updateNoShowConfig({
        enabled: true,
        threshold: values.noShowCount,
        blacklistDays: values.blacklistDays,
      });
      message.success("保存成功");
    } catch (error) {
      message.error("保存失败");
    } finally {
      setLoading(false);
    }
  };

  // 添加特殊日期
  const handleAddTimeSetting = async () => {
    const values = timeForm.getFieldsValue();
    if (!values.date || !values.timeRange) {
      message.error("请填写完整信息");
      return;
    }

    setTimeLoading(true);
    try {
      await addSpecialDate({
        startDate: values.date.format("YYYY-MM-DD"),
        endDate: values.date.format("YYYY-MM-DD"),
        dateType: values.type || 1,
        remark: values.remark || "入校时间",
        startTime: values.timeRange[0].format("HH:mm"),
        endTime: values.timeRange[1].format("HH:mm"),
      });
      await loadSpecialDateList();
      timeForm.resetFields();
      message.success("添加成功");
    } catch (error) {
      message.error("添加失败");
    } finally {
      setTimeLoading(false);
    }
  };

  // 删除特殊日期
  const handleDeleteTimeSetting = async (id: number) => {
    setTimeLoading(true);
    try {
      await deleteSpecialDate(id);
      setTimeSettings(timeSettings.filter((item) => item.specialDateId !== id));
      message.success("删除成功");
    } catch (error) {
      message.error("删除失败");
    } finally {
      setTimeLoading(false);
    }
  };

  const timeColumns = [
    {
      title: "日期范围",
      key: "dateRange",
      render: (_: unknown, record: SpecialDate) =>
        `${record.startDate} 至 ${record.endDate}`,
    },
    {
      title: "时间范围",
      key: "timeRange",
      render: (_: unknown, record: SpecialDate) => {
        if (record.startTime && record.endTime) {
          return `${record.startTime} 至 ${record.endTime}`;
        }
        return "-";
      },
    },
    {
      title: "类型",
      key: "dateType",
      render: (_: unknown, record: SpecialDate) => {
        return record.dateType === 1 ? "工作日" : "节假日";
      },
    },
    {
      title: "备注",
      dataIndex: "remark",
      key: "remark",
    },
    {
      title: "操作",
      key: "action",
      render: (_: unknown, record: SpecialDate) => (
        <Button
          type="link"
          danger
          icon={<DeleteOutlined />}
          onClick={() => handleDeleteTimeSetting(record.specialDateId)}
          loading={timeLoading}
        >
          删除
        </Button>
      ),
    },
  ];

  const items: TabsProps["items"] = [
    {
      key: "noshow",
      label: "爽约设置",
      children: (
        <Form
          form={noShowForm}
          layout="horizontal"
          onFinish={handleSaveNoShow}
          initialValues={{
            lateMinutes: 11,
            noShowCount: 7,
            blacklistDays: 4,
          }}
          labelCol={{ span: 6 }}
          wrapperCol={{ span: 18 }}
        >
          <Form.Item
            label="迟到多少分钟算爽约"
            name="lateMinutes"
            rules={[{ required: true, message: "请输入分钟数" }]}
          >
            <InputNumber min={1} max={120} style={{ width: 120 }} />
          </Form.Item>

          <Form.Item
            label="爽约多少次进黑名单"
            name="noShowCount"
            rules={[{ required: true, message: "请输入次数" }]}
          >
            <InputNumber min={1} max={100} style={{ width: 120 }} />
          </Form.Item>

          <Form.Item
            label="黑名单限制天数"
            name="blacklistDays"
            rules={[{ required: true, message: "请输入天数" }]}
          >
            <InputNumber min={1} max={365} style={{ width: 120 }} />
          </Form.Item>

          <Form.Item wrapperCol={{ offset: 6, span: 18 }}>
            <Button type="primary" htmlType="submit" loading={loading}>
              保存设置
            </Button>
          </Form.Item>
        </Form>
      ),
    },
    {
      key: "visittime",
      label: "入校时间设置",
      children: (
        <div>
          <Form form={timeForm} layout="inline" style={{ marginBottom: 24 }}>
            <Form.Item
              label="日期"
              name="date"
              rules={[{ required: true, message: "请选择日期" }]}
            >
              <DatePicker style={{ width: 180 }} />
            </Form.Item>

            <Form.Item
              label="时间范围"
              name="timeRange"
              rules={[{ required: true, message: "请选择时间" }]}
            >
              <TimeRangePicker
                format="HH:mm"
                placeholder={["开始时间", "结束时间"]}
              />
            </Form.Item>

            <Form.Item label="类型">
              <Form.Item name="type" style={{ margin: 0 }}>
                <Select defaultValue={1} style={{ width: 100 }}>
                  <Select.Option value={1}>工作日</Select.Option>
                  <Select.Option value={2}>节假日</Select.Option>
                </Select>
              </Form.Item>
            </Form.Item>

            <Form.Item label="备注" name="remark">
              <Input placeholder="请输入备注" style={{ width: 150 }} />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={handleAddTimeSetting}
                loading={timeLoading}
              >
                新增
              </Button>
            </Form.Item>
          </Form>

          <Table
            columns={timeColumns}
            dataSource={timeSettings}
            rowKey="id"
            pagination={false}
            loading={timeLoading}
          />
        </div>
      ),
    },
  ];

  return (
    <div className={styles.settingsPage}>
      <Tabs items={items} />
    </div>
  );
};

export default SettingsPage;
