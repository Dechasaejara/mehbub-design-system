"use client";

import { useMemo, useState } from "react";
import {
  Alert,
  Badge,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Dialog,
  DialogContent,
  DialogTrigger,
  Drawer,
  EmptyState,
  FileUpload,
  Inline,
  Input,
  Pagination,
  ProgressIndicator,
  Select,
  Skeleton,
  Slider,
  Stack,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TextArea,
  ToastProvider,
  useToast,
} from "@dechasaejara/react";
import { WorkspaceRoute } from "../_components/WorkspaceRoute";

const PEOPLE = [
  ["Ana", 32],
  ["Ben", 91],
  ["Cleo", 58],
  ["Dev", 77],
  ["Eli", 45],
] as const;

function StudioToastButton() {
  const { toast } = useToast();
  return (
    <Button
      onClick={() =>
        toast({
          title: "Changes saved",
          description: "The studio preview is up to date.",
          tone: "success",
        })
      }
    >
      Show toast
    </Button>
  );
}

function StudioPlayground() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [volume, setVolume] = useState(40);
  const [view, setView] = useState<"ready" | "loading" | "empty" | "error">(
    "ready",
  );

  const filtered = useMemo(
    () =>
      PEOPLE.filter(([name]) =>
        name.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  );
  const pageCount = Math.max(1, Math.ceil(filtered.length / 2));
  const current = Math.min(page, pageCount);
  const rows = filtered.slice(current * 2 - 2, current * 2);

  return (
    <Stack gap="lg" className="studio-playground">
      <Card padding="lg">
        <CardHeader>
          <CardTitle>Interactive studio</CardTitle>
          <CardDescription>
            Test Mehbub components, states, and layout. Use the top bar for
            theme, style, density, corners, and text size.
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="studio-grid">
        <Card padding="lg">
          <CardHeader>
            <CardTitle>Actions</CardTitle>
          </CardHeader>
          <Inline gap="sm">
            <Button>Save changes</Button>
            <Button variant="secondary">Cancel</Button>
            <Button variant="outline">Preview</Button>
            <Button variant="ghost">Skip</Button>
            <Button variant="danger">Delete file</Button>
            <Button disabled>Disabled</Button>
            <Button
              loading={loading}
              onClick={() => {
                setLoading(true);
                window.setTimeout(() => setLoading(false), 1200);
              }}
            >
              Publish
            </Button>
          </Inline>
        </Card>

        <Card padding="lg">
          <CardHeader>
            <CardTitle>Fields</CardTitle>
          </CardHeader>
          <Stack gap="md">
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              onBlur={() =>
                setEmailError(
                  email && !email.includes("@")
                    ? "Enter an email like name@example.com."
                    : "",
                )
              }
              error={emailError}
              hint="Work email for the workspace."
            />
            <Input label="Nickname" optional hint="Shown on comments." />
            <Select
              label="Role"
              options={[
                { value: "designer", label: "Designer" },
                { value: "developer", label: "Developer" },
                { value: "manager", label: "Manager" },
              ]}
              defaultValue="designer"
            />
            <TextArea label="Notes" optional />
            <Checkbox label="Send a summary email" defaultChecked />
            <Switch label="Notify on publish" defaultChecked />
            <Slider
              label="Volume"
              value={volume}
              onChange={(event) => setVolume(Number(event.target.value))}
            />
            <FileUpload
              label="Drop a file or browse"
              hint="PDF or image, one file."
            />
          </Stack>
        </Card>

        <Card padding="lg">
          <CardHeader>
            <CardTitle>Feedback and overlays</CardTitle>
          </CardHeader>
          <Stack gap="md">
            <Alert tone="info" title="Studio tip">
              Switch light and dark mode from the top bar.
            </Alert>
            <Alert tone="warning" title="Contrast check">
              Focus rings use the dedicated focus token.
            </Alert>
            <ProgressIndicator value={64} label="Upload progress" />
            <Inline gap="sm">
              <Skeleton variant="circle" />
              <Stack gap="sm" style={{ flex: 1 }}>
                <Skeleton />
                <Skeleton width="70%" />
              </Stack>
            </Inline>
            <Inline gap="sm">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline">Open dialog</Button>
                </DialogTrigger>
                <DialogContent
                  title="Delete draft?"
                  description="This removes the draft from the studio."
                  footer={
                    <Inline gap="sm">
                      <Button variant="secondary">Cancel</Button>
                      <Button variant="danger">Delete draft</Button>
                    </Inline>
                  }
                >
                  The published page stays available.
                </DialogContent>
              </Dialog>
              <Button variant="secondary" onClick={() => setDrawerOpen(true)}>
                Open drawer
              </Button>
              <StudioToastButton />
            </Inline>
            <Drawer
              open={drawerOpen}
              onOpenChange={setDrawerOpen}
              title="Order details"
            >
              <p>3 items, shipping included.</p>
              <Button onClick={() => setDrawerOpen(false)}>Close</Button>
            </Drawer>
          </Stack>
        </Card>

        <Card padding="lg">
          <CardHeader>
            <CardTitle>Data states</CardTitle>
          </CardHeader>
          <Inline gap="sm">
            {(
              [
                ["ready", "Ready"],
                ["loading", "Loading"],
                ["empty", "Empty"],
                ["error", "Error"],
              ] as const
            ).map(([id, label]) => (
              <Button
                key={id}
                size="sm"
                variant={view === id ? "primary" : "outline"}
                onClick={() => setView(id)}
              >
                {label}
              </Button>
            ))}
          </Inline>
          {view === "loading" ? (
            <Stack gap="sm">
              <Skeleton />
              <Skeleton />
              <Skeleton width="60%" />
            </Stack>
          ) : null}
          {view === "empty" ? (
            <EmptyState
              title="No records yet"
              description="Create a record to populate this table."
              action={<Button>Create record</Button>}
            />
          ) : null}
          {view === "error" ? (
            <Alert tone="danger" title="Could not load records">
              Check the connection, then retry.
              <div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setView("ready")}
                >
                  Retry
                </Button>
              </div>
            </Alert>
          ) : null}
          {view === "ready" ? (
            <Stack gap="md">
              <Input
                label="Search people"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setPage(1);
                }}
              />
              {rows.length === 0 ? (
                <EmptyState
                  title="No people match"
                  description="Clear search to see the full list."
                  action={
                    <Button variant="outline" onClick={() => setQuery("")}>
                      Clear search
                    </Button>
                  }
                />
              ) : (
                <table className="agency-table studio-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map(([name, score]) => (
                      <tr key={name}>
                        <td>{name}</td>
                        <td>{score}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              <Pagination
                page={current}
                pageCount={pageCount}
                onPageChange={setPage}
              />
            </Stack>
          ) : null}
        </Card>
      </div>

      <Card padding="lg">
        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">
            <p>Dashboard recipe: title, one primary action, then the table.</p>
            <Badge value="Live" />
          </TabsContent>
          <TabsContent value="activity">
            <p>Tabs switch views of the same object.</p>
          </TabsContent>
        </Tabs>
      </Card>
    </Stack>
  );
}

export default function StudioPage() {
  return (
    <WorkspaceRoute
      title="Component studio"
      description="Interactive Mehbub playground for components, states, themes, and layout."
    >
      <ToastProvider>
        <StudioPlayground />
      </ToastProvider>
    </WorkspaceRoute>
  );
}
