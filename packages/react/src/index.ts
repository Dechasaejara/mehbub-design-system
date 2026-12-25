/**
 * @stable Theme provider for Agency web components.
 */
export { AgencyProvider, useAgencyTheme } from "./provider.js";
export type { DesignStyle } from "@dechasaejara/themes";

export {
  Breadcrumb,
  type BreadcrumbItem,
  type BreadcrumbProps,
} from "./components/breadcrumb.js";
export {
  BentoGrid,
  BentoItem,
  type BentoItemProps,
} from "./layout/bento-grid.js";

/**
 * @stable Intl for shared UI chrome (grid, admin, loading).
 */
export {
  AgencyIntlProvider,
  useAgencyIntl,
  defineAgencyMessages,
  enMessages,
  amMessages,
  amMessagesExample,
  deepMergeMessages,
  mergeLocaleCatalog,
  translate,
  formatMessage,
  useDataGridLabels,
  gridLabel,
} from "./intl/index.js";
export type {
  AgencyMessages,
  AgencyMessageKey,
  DeepPartialAgencyMessages,
  AgencyIntlContextValue,
} from "./intl/index.js";

/**
 * @stable Core layout and interactive primitives.
 */
export {
  Button,
  Card,
  Input,
  TextArea,
  Select,
  Combobox,
  DateField,
  DatePicker,
  DateRangePicker,
  CalendarGrid,
  formatDatePickerValue,
  formatDateRangeValue,
  parseDatePickerValue,
  parseDateRangeValue,
  Avatar,
  Badge,
  Tag,
  InlineMessage,
  Alert,
  EmptyState,
  Skeleton,
  Separator,
  Stack,
  Inline,
  BarChart,
  DonutChart,
  Sparkline,
} from "./components/index.js";
export type {
  ButtonProps,
  ButtonSize,
  ButtonVariant,
  InputProps,
  InputVariant,
  InputSize,
  InputClassNames,
  TextAreaProps,
  TextAreaVariant,
  TextAreaSize,
  TextAreaResize,
  TextAreaClassNames,
  SelectProps,
  ComboboxProps,
  SelectOption,
  SelectVariant,
  SelectSize,
  SelectClassNames,
  DateFieldProps,
  DateFieldVariant,
  DateFieldSize,
  DateFieldClassNames,
  DatePickerProps,
  DatePickerSize,
  DatePickerClassNames,
  DateRangePickerProps,
  DateRange,
  DateRangePreset,
  CalendarView,
  CalendarGridProps,
  DateConstraints,
  DisabledDateMatcher,
  CardProps,
  CardVariant,
  CardPadding,
  AvatarProps,
  BadgeProps,
  BadgeTone,
  BadgeVariant,
  BadgeSize,
  TagProps,
  TagTone,
  TagVariant,
  TagSize,
  InlineMessageProps,
  AlertProps,
  AlertTone,
  EmptyStateProps,
  SkeletonProps,
  SkeletonVariant,
  SeparatorProps,
  LayoutPrimitiveProps,
  InlineProps,
  ChartDatum,
  ChartTone,
  BarChartProps,
  DonutChartProps,
  SparklineProps,
} from "./components/index.js";

export {
  Checkbox,
  RadioGroup,
  Radio,
  Switch,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  Dialog,
  DialogTrigger,
  DialogContent,
  ProgressIndicator,
  Tooltip,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
  ToastProvider,
  Toaster,
  useToast,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  FormModal,
  ConfirmDialog,
  Pagination,
  Slider,
  FileUpload,
  Drawer,
} from "./interactive/index.js";
export type {
  CheckboxProps,
  CheckboxSize,
  CheckboxClassNames,
  RadioGroupProps,
  RadioProps,
  RadioSize,
  RadioGroupVariant,
  RadioGroupClassNames,
  RadioClassNames,
  SwitchProps,
  SwitchSize,
  SwitchClassNames,
  DropdownMenuProps,
  DropdownMenuTriggerProps,
  DropdownMenuContentProps,
  DropdownMenuItemProps,
  DialogProps,
  DialogTriggerProps,
  DialogContentProps,
  DialogSize,
  DialogClassNames,
  ProgressIndicatorProps,
  TooltipProps,
  TooltipSide,
  TooltipTone,
  CardHeaderProps,
  CardTitleProps,
  CardDescriptionProps,
  CardFooterProps,
  CardFooterAlign,
  CardTitleLevel,
  ToastProviderProps,
  ToasterProps,
  ToastInput,
  ToastRecord,
  ToastTone,
  ToastPosition,
  ToastAction,
  ToastClassNames,
  TabsProps,
  TabsListProps,
  TabsTriggerProps,
  TabsContentProps,
  TabsVariant,
  TabsSize,
  TabsOrientation,
  TabsClassNames,
  FormModalProps,
  FormModalClassNames,
  ConfirmDialogProps,
  ConfirmDialogClassNames,
  PaginationProps,
  SliderProps,
  FileUploadProps,
  DrawerProps,
} from "./interactive/index.js";

/**
 * @stable Screen-reader-only text helper.
 */
export { VisuallyHidden } from "./visually-hidden.js";
export type { VisuallyHiddenProps } from "./visually-hidden.js";

/**
 * @stable Studio sidebar, topbar, and app shell layout primitives.
 */
export {
  Sidebar,
  type SidebarBrand,
  type SidebarProps,
  type SidebarSection,
  type ShellLinkComponent,
  type ShellLinkProps,
} from "./shell/Sidebar.js";
export {
  Topbar,
  type TopbarProps,
  type TopbarSearchProps,
  type TopbarStyleOption,
  type TopbarUtilitiesProps,
} from "./shell/Topbar.js";
export { AppShell, type AppShellProps } from "./shell/AppShell.js";
export { AppLayout, type AppLayoutProps } from "./shell/AppLayout.js";
export {
  SidebarNavMenu,
  SidebarNavMenu as StudioNavMenu,
} from "./shell/SidebarNavMenu.js";
export { ShellToggleButton } from "./shell/ShellToggleButton.js";
export { NavIcon } from "./shell/NavIcon.js";
export type { ShellNavNode } from "./shell/nav.js";
export {
  MEHBUB_SIDEBAR_SECTIONS,
  ancestorIds,
  collectOpenIds,
  currentNavHref,
  flattenNav,
  isCurrentNavItem,
  isNavActive,
  nodeContainsPath,
} from "./shell/nav.js";

/**
 * @stable EGMS admin layout primitives (ported from egms-admin).
 */
export {
  PageTitle,
  SectionTitle,
  LeadText,
  CaptionText,
  EyebrowText,
  PageCanvas,
  PageFrame,
  WorkspacePage,
  SectionPanel,
  FieldGroup,
  FormGrid,
  FormGridItem,
  LayoutGrid,
  GridCol,
  PageSection,
  PageStatGrid,
  PageStat,
  FormErrors,
  SwitchField,
  Accordion,
  PrimaryActions,
} from "./layout/index.js";
export type {
  SwitchFieldProps,
  AccordionItem,
  AccordionProps,
  AccordionVariant,
  AccordionClassNames,
  WorkspacePageProps,
  ColSpan,
  ColStart,
  LayoutGridGap,
  LayoutGridProps,
  GridColProps,
} from "./layout/index.js";

/**
 * @stable Feature-rich data table (ported from egms-admin DataGrid).
 */
export { DataGrid, DEFAULT_LABELS, DEFAULT_QUERY } from "./data-grid/index.js";
export type {
  DataGridColumn,
  DataGridDensity,
  DataGridFeatures,
  DataGridMobileView,
  DataGridProps,
  DataGridQuery,
  DataGridSort,
  DataGridServerPagination,
  DataGridLabels,
} from "./data-grid/index.js";

/**
 * @stable EGMS admin UI primitives (ported from egms-admin).
 */
export {
  LoadingIndicator,
  Spinner,
  NavigationLoadingBar,
  RouteLoadingOverlay,
  AdminEmptyState,
  PageEmptyState,
  AdminStatusBadge,
  statusTone,
  formatStatusLabel,
  PageListShell,
  ListSection,
  ListPagePanel,
  AdminPageHeader,
  HeaderFact,
  DetailLayout,
  DetailSummary,
  DetailMeta,
  DetailPanel,
  PageErrorState,
  SectionErrorState,
  ListGridSkeleton,
  PageLoadingState,
  KpiWidget,
  KpiWidgetGrid,
  ThemeSwitcher,
} from "./admin-ui/index.js";
export type {
  AdminStatusBadgeProps,
  AdminEmptyStateProps,
  AdminPageHeaderProps,
  QueryErrorState,
  StatusBadgeTone,
  KpiWidgetProps,
  KpiWidgetGridProps,
  KpiWidgetTone,
  KpiWidgetTrend,
  ThemeSwitcherProps,
  ThemeSwitcherBrand,
} from "./admin-ui/index.js";
