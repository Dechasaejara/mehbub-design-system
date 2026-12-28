"use client";

import { useState } from "react";
import {
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  ColorField,
  DateField,
  Inline,
  Input,
  OtpInput,
  Radio,
  RadioGroup,
  Select,
  Stack,
  Switch,
  TagInput,
  TextArea,
} from "@dechasaejara/react";
import { WorkspaceRoute } from "../_components/WorkspaceRoute";

export default function FormsPage() {
  const [newsletter, setNewsletter] = useState(true);

  return (
    <WorkspaceRoute
      title="Forms"
      eyebrow="FORMS & ICONS"
      description="Mehbub-style form canvas using shared Input, Select, DateField, and Switch primitives."
    >
      <Inline gap="md" align="start" wrap>
        <Card variant="outlined" padding="md" className="mehbub-panel-grow">
          <CardHeader>
            <CardTitle>Account details</CardTitle>
            <CardDescription>Basic profile form layout</CardDescription>
          </CardHeader>
          <Stack gap="md">
            <Inline gap="md" wrap>
              <Input label="First name" placeholder="Decha" />
              <Input label="Last name" placeholder="Saejara" />
            </Inline>
            <Input label="Email" type="email" placeholder="you@company.com" />
            <TextArea label="Bio" placeholder="Short introduction" rows={4} />
            <DateField label="Start date" />
            <OtpInput label="Verification code" />
            <TagInput label="Labels" defaultValue={["Design", "Docs"]} />
            <ColorField label="Brand color" defaultValue="#6d35e0" />
            <Select
              label="Role"
              options={[
                { value: "admin", label: "Admin" },
                { value: "editor", label: "Editor" },
                { value: "viewer", label: "Viewer" },
              ]}
              defaultValue="editor"
            />
            <Inline gap="md" align="center">
              <Checkbox label="I agree to the terms" defaultChecked />
              <Switch
                label="Newsletter"
                checked={newsletter}
                onCheckedChange={setNewsletter}
              />
            </Inline>
            <RadioGroup name="plan" label="Plan" defaultValue="pro">
              <Radio value="starter" label="Starter" />
              <Radio value="pro" label="Pro" />
              <Radio value="enterprise" label="Enterprise" />
            </RadioGroup>
            <Inline gap="sm">
              <Button>Save changes</Button>
              <Button variant="secondary">Cancel</Button>
            </Inline>
          </Stack>
        </Card>
        <Card variant="outlined" padding="md" className="mehbub-panel-side">
          <CardHeader>
            <CardTitle>Tips</CardTitle>
            <CardDescription>Form guidance</CardDescription>
          </CardHeader>
          <Stack gap="sm">
            <p className="mehbub-help-copy">
              Keep labels short, surface validation inline, and use semantic
              tokens for light/dark parity.
            </p>
            <Button variant="tertiary" fullWidth>
              Open form controls
            </Button>
          </Stack>
        </Card>
      </Inline>
    </WorkspaceRoute>
  );
}
