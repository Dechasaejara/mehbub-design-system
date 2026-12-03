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
import { dataGridSections } from "./modules/data-grid";
import { adminPageHeaderSections } from "./modules/admin-page-header";
import { avatarSections } from "./modules/avatar";
import { badgeSections } from "./modules/badge";
import { tagSections } from "./modules/tag";
import { inlineMessageSections } from "./modules/inline-message";
import { stackSections } from "./modules/stack";
import { inlineSections } from "./modules/inline";

import type { ComponentExampleSection } from "./types";

export const componentExampleRegistry: Record<
  string,
  ComponentExampleSection[]
> = {
  Button: buttonSections,
  Input: inputSections,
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
  DataGrid: dataGridSections,
  AdminPageHeader: adminPageHeaderSections,
  PageListShell: adminPageHeaderSections,
  DetailLayout: adminPageHeaderSections,
  AdminStatusBadge: adminPageHeaderSections,
  LoadingIndicator: adminPageHeaderSections,
  PageErrorState: adminPageHeaderSections,
};
