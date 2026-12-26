export interface NavMenuItem {
  id: string;
  name: string;
  path: string;
  description: string;
}

export interface NavMenuGroup {
  id: string;
  group: string;
  items: NavMenuItem[];
}

export const SITE_CONFIG = {
  brandName: "UIUX Portal",
  subtitle: "前端组件与设计标准",
  logoSrc: "/logo.svg",
};

export const OVERVIEW_NAV_ITEM: NavMenuItem = {
  id: "overview",
  name: "组件总览",
  path: "/",
  description: "浏览全部设计标准、通用组件与页面模板",
};

export const NAV_GROUPS: NavMenuGroup[] = [
  {
    id: "foundation",
    group: "设计标准",
    items: [
      {
        id: "color",
        name: "Color 色彩标准",
        path: "/foundation/color",
        description: "背景、文字、描边、主色与状态色的唯一固定类名",
      },
      {
        id: "typography",
        name: "Typography 字体标准",
        path: "/foundation/typography",
        description: "系统字体栈、7 档场景字阶与 3 档字重规范",
      },
    ],
  },
  {
    id: "basic",
    group: "基础组件",
    items: [
      {
        id: "sidebar",
        name: "Sidebar 侧边栏",
        path: "/components/sidebar",
        description: "两级手风琴折叠左侧菜单、折叠窄栏与无障碍抽屉组件",
      },
      {
        id: "button",
        name: "Button 按钮",
        path: "/components/button",
        description: "标准按钮 (Button) 与五色数据行操作按钮 (DataButton)",
      },
      {
        id: "badge",
        name: "Badge 徽标",
        path: "/components/badge",
        description: "五色状态徽标 (Badge) 与关联计数交互胶囊 (DataBadge · 点击拉起穿梭框弹窗)",
      },
      {
        id: "spinner",
        name: "Spinner 加载器",
        path: "/components/spinner",
        description: "统一标准尺寸旋转加载指示器",
      },
    ],
  },
  {
    id: "form",
    group: "表单控件",
    items: [
      {
        id: "input",
        name: "Input 输入框",
        path: "/components/input",
        description: "单行文本、内置显隐密码框、数值与日期输入框",
      },
      {
        id: "textarea",
        name: "TextArea 文本域",
        path: "/components/textarea",
        description: "默认随内容自适应增高的多行文本域",
      },
      {
        id: "select",
        name: "Select 下拉选择",
        path: "/components/select",
        description: "单选下拉与支持连续勾选的多选下拉",
      },
      {
        id: "choice-input",
        name: "选项控件",
        path: "/components/choice-input",
        description: "复选框、单选框与开关的用法和状态",
      },
      {
        id: "date-range",
        name: "DateRange 日期范围",
        path: "/components/date-range",
        description: "起止日期选择、顺序校验与窄屏换行",
      },
      {
        id: "slider",
        name: "滑块",
        path: "/components/slider",
        description: "数值区间选择、步长和校验提示",
      },
      {
        id: "transfer",
        name: "Transfer 穿梭框",
        path: "/components/transfer",
        description: "左右主次分明的双栏搜索与批量穿梭选择器",
      },
    ],
  },
  {
    id: "data",
    group: "数据展示",
    items: [
      {
        id: "table",
        name: "Table 表格",
        path: "/components/table",
        description: "支持吸顶表头、等宽数字列与三色副数据的数据表格",
      },
      {
        id: "pagination",
        name: "Pagination 分页",
        path: "/components/pagination",
        description: "统计条数与智能省略号页码切换",
      },
      {
        id: "tabs",
        name: "Tabs 标签页",
        path: "/components/tabs",
        description: "一体化白底卡片顶栏标签切换容器与面板 (Tabs / TabPanel)",
      },
    ],
  },
  {
    id: "feedback",
    group: "反馈与弹窗",
    items: [
      {
        id: "modal",
        name: "Modal 表单弹窗",
        path: "/components/modal",
        description: "用于添加与编辑数据的固定三段式表单弹窗",
      },
      {
        id: "toast",
        name: "Toast 提示与确认",
        path: "/components/toast",
        description: "阻断背景防误触的轻提示通知与确认弹窗（含倒计时确认）",
      },
    ],
  },
  {
    id: "templates",
    group: "页面模板",
    items: [
      {
        id: "signin",
        name: "登录页",
        path: "/signin",
        description: "独立全屏登录页模板",
      },
      {
        id: "signup",
        name: "注册页",
        path: "/signup",
        description: "独立全屏注册页模板",
      },
      {
        id: "form-validation",
        name: "表单校验",
        path: "/templates/form-validation",
        description: "空表单的必填校验、字段提示与重置",
      },
      {
        id: "not-found",
        name: "NotFound 404页",
        path: "/templates/not-found",
        description: "页面缺省状态页模板",
      },
    ],
  },
];

export const ALL_NAV_ITEMS: NavMenuItem[] = [
  OVERVIEW_NAV_ITEM,
  ...NAV_GROUPS.flatMap((g) => g.items),
];
