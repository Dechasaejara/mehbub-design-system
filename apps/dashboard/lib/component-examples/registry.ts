import { buttonSections } from "./modules/button";
import { inputSections } from "./modules/input";
import { checkboxSections } from "./modules/checkbox";
import { switchSections } from "./modules/switch";
import { cardSections } from "./modules/card";
import { dialogSections } from "./modules/dialog";
import { radioGroupSections } from "./modules/radio-group";
import { dropdownMenuSections } from "./modules/dropdown-menu";
import { progressIndicatorSections } from "./modules/progress-indicator";
import { tooltipSections } from "./modules/tooltip";
import { pageFrameSections } from "./modules/page-frame";
import {
  layoutGridSections,
  workspacePageSections,
} from "./modules/workspace-page";
import { dataGridSections } from "./modules/data-grid";
import { adminPageHeaderSections } from "./modules/admin-page-header";
import {
  adminFormChromeSections,
  detailPageSections,
} from "./modules/detail-pages";
import { avatarSections } from "./modules/avatar";
import { badgeSections } from "./modules/badge";
import { tagSections } from "./modules/tag";
import { inlineMessageSections } from "./modules/inline-message";
import { stackSections } from "./modules/stack";
import { inlineSections } from "./modules/inline";
import { textAreaSections } from "./modules/text-area";
import { selectSections } from "./modules/select";
import { dateFieldSections } from "./modules/date-field";
import {
  datePickerSections,
  dateRangePickerSections,
} from "./modules/date-picker";
import { tabsSections } from "./modules/tabs";
import { toastSections } from "./modules/toast";
import { formModalSections } from "./modules/form-modal";
import { accordionSections } from "./modules/accordion";
import { breadcrumbSections } from "./modules/breadcrumb";
import { bentoGridSections } from "./modules/bento-grid";
import { barChartSections } from "./modules/bar-chart";
import { donutChartSections } from "./modules/donut-chart";
import { sparklineSections } from "./modules/sparkline";
import {
  alertSections,
  drawerSections,
  emptyStateSections,
  fileUploadSections,
  paginationSections,
  separatorSections,
  skeletonSections,
  sliderSections,
} from "./modules/quality-primitives";
import {
  aspectRatioSections,
  avatarGroupSections,
  backToTopSections,
  bannerSections,
  buttonGroupSections,
  circularProgressSections,
  codeBlockSections,
  collapsibleSections,
  colorFieldSections,
  copyButtonSections,
  descriptionListSections,
  hoverCardSections,
  kbdSections,
  meterSections,
  otpInputSections,
  popoverSections,
  ratingSections,
  scrollAreaSections,
  segmentedControlSections,
  statSections,
  stepperSections,
  tagInputSections,
  timelineSections,
  toggleGroupSections,
  toggleSections,
} from "./modules/catalog-primitives";

import type { ComponentExampleSection } from "./types";

export const componentExampleRegistry: Record<
  string,
  ComponentExampleSection[]
> = {
  Button: buttonSections,
  Input: inputSections,
  TextArea: textAreaSections,
  Select: selectSections,
  DateField: dateFieldSections,
  DatePicker: datePickerSections,
  DateRangePicker: dateRangePickerSections,
  Tabs: tabsSections,
  Toast: toastSections,
  FormModal: formModalSections,
  Accordion: accordionSections,
  Breadcrumb: breadcrumbSections,
  BentoGrid: bentoGridSections,
  BarChart: barChartSections,
  DonutChart: donutChartSections,
  Sparkline: sparklineSections,
  Checkbox: checkboxSections,
  Switch: switchSections,
  Card: cardSections,
  Dialog: dialogSections,
  RadioGroup: radioGroupSections,
  DropdownMenu: dropdownMenuSections,
  ProgressIndicator: progressIndicatorSections,
  Tooltip: tooltipSections,
  Avatar: avatarSections,
  Badge: badgeSections,
  Tag: tagSections,
  InlineMessage: inlineMessageSections,
  Stack: stackSections,
  Inline: inlineSections,
  PageFrame: pageFrameSections,
  WorkspacePage: workspacePageSections,
  LayoutGrid: layoutGridSections,
  GridCol: layoutGridSections,
  DataGrid: dataGridSections,
  AdminPageHeader: adminPageHeaderSections,
  PageListShell: adminPageHeaderSections,
  DetailLayout: adminPageHeaderSections,
  AdminStatusBadge: adminPageHeaderSections,
  AdminEmptyState: adminPageHeaderSections,
  LoadingIndicator: adminPageHeaderSections,
  PageErrorState: adminPageHeaderSections,
  KpiWidget: adminPageHeaderSections,
  ThemeSwitcher: adminPageHeaderSections,
  DetailBreadcrumbBar: detailPageSections,
  DetailHeroCard: detailPageSections,
  DetailSummaryStrip: detailPageSections,
  DetailOverviewSplit: detailPageSections,
  DetailOverviewCard: detailPageSections,
  DetailLifecyclePanel: detailPageSections,
  DetailTabTableCard: detailPageSections,
  FitSelect: adminFormChromeSections,
  EntityCheckboxList: adminFormChromeSections,
  LifecycleAside: adminFormChromeSections,
  MutationReveal: adminFormChromeSections,
  GlobalCursor: adminFormChromeSections,
  ActionFeedback: adminFormChromeSections,
  ConfirmDialog: adminPageHeaderSections,
  Alert: alertSections,
  EmptyState: emptyStateSections,
  Skeleton: skeletonSections,
  Separator: separatorSections,
  Pagination: paginationSections,
  Slider: sliderSections,
  FileUpload: fileUploadSections,
  Drawer: drawerSections,
  ButtonGroup: buttonGroupSections,
  Toggle: toggleSections,
  ToggleGroup: toggleGroupSections,
  CopyButton: copyButtonSections,
  SegmentedControl: segmentedControlSections,
  Rating: ratingSections,
  OtpInput: otpInputSections,
  TagInput: tagInputSections,
  ColorField: colorFieldSections,
  Stepper: stepperSections,
  BackToTop: backToTopSections,
  Popover: popoverSections,
  HoverCard: hoverCardSections,
  Banner: bannerSections,
  Meter: meterSections,
  CircularProgress: circularProgressSections,
  Kbd: kbdSections,
  CodeBlock: codeBlockSections,
  DescriptionList: descriptionListSections,
  Timeline: timelineSections,
  AvatarGroup: avatarGroupSections,
  Stat: statSections,
  Collapsible: collapsibleSections,
  AspectRatio: aspectRatioSections,
  ScrollArea: scrollAreaSections,
};
