"use client";

import { useState, type ReactNode } from "react";
import {
  Avatar,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  CaptionText,
  Inline,
  Stack,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tag,
} from "@dechasaejara/react";
import { WorkspaceRoute } from "../../_components/WorkspaceRoute";

const HOME_COPY =
  "How hotel deals can help you live a better life. How celebrity cruises aren't as bad as you think. How cultural solutions can help you predict the future.";
const PROFILE_COPY =
  "Unbelievable healthy snack success stories. Restaurant weeks by the numbers. The complete beginner's guide to cooking healthy food.";
const CONTACT_COPY =
  "Why delicious magazines are killing you. Why restaurants are making the world a better place. The evolution of chef uniforms.";

/**
 * Mehbub Navs & Tabs studio — Mehbub Tabs primitives.
 * Reference: preview.sprukomarket.com/.../navs_tabs.html (layout only; no Spruko assets).
 */
export default function NavsTabsPage() {
  return (
    <WorkspaceRoute
      title="Navs & Tabs"
      breadcrumb={[
        { label: "Elements", href: "/components" },
        { label: "Navs & Tabs" },
      ]}
    >
      <Stack gap="lg" className="mehbub-elements mehbub-navs-tabs">
        <TabsDemoCard
          id="basic-pills"
          title="Basic Pill Tabs With Links"
          description="Pills variant for compact segmented navigation."
          code={`<Tabs defaultValue="home" variant="pills">\n  <TabsList>\n    <TabsTrigger value="home">Home</TabsTrigger>\n    <TabsTrigger value="profile">Profile</TabsTrigger>\n    <TabsTrigger value="contact">Contact</TabsTrigger>\n  </TabsList>\n  <TabsContent value="home">…</TabsContent>\n</Tabs>`}
        >
          <Tabs defaultValue="home" variant="pills">
            <TabsList>
              <TabsTrigger value="home">Home</TabsTrigger>
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="contact">Contact</TabsTrigger>
            </TabsList>
            <TabsContent value="home">
              <CaptionText>{HOME_COPY}</CaptionText>
            </TabsContent>
            <TabsContent value="profile">
              <CaptionText>{PROFILE_COPY}</CaptionText>
            </TabsContent>
            <TabsContent value="contact">
              <CaptionText>{CONTACT_COPY}</CaptionText>
            </TabsContent>
          </Tabs>
        </TabsDemoCard>

        <TabsDemoCard
          id="justified-pills"
          title="Justified Pill Tabs With Links"
          description="Equal-width pill triggers across the tab rail."
          code={`<Tabs defaultValue="home" variant="pills" className="mehbub-tabs-justified">\n  <TabsList>…</TabsList>\n</Tabs>`}
        >
          <Tabs
            defaultValue="home"
            variant="pills"
            className="mehbub-tabs-justified"
          >
            <TabsList>
              <TabsTrigger value="home">Home</TabsTrigger>
              <TabsTrigger value="about">About</TabsTrigger>
              <TabsTrigger value="services">Services</TabsTrigger>
              <TabsTrigger value="license">License</TabsTrigger>
            </TabsList>
            <TabsContent value="home">
              <CaptionText>{HOME_COPY}</CaptionText>
            </TabsContent>
            <TabsContent value="about">
              <CaptionText>
                How travel coupons make you a better planner. Why cultural
                solutions are the new black.
              </CaptionText>
            </TabsContent>
            <TabsContent value="services">
              <CaptionText>{PROFILE_COPY}</CaptionText>
            </TabsContent>
            <TabsContent value="license">
              <CaptionText>{CONTACT_COPY}</CaptionText>
            </TabsContent>
          </Tabs>
        </TabsDemoCard>

        <div className="mehbub-tabs-grid">
          <TabsDemoCard
            id="underline"
            title="Underline Tabs"
            description="Default underline style for document-style panels."
            code={`<Tabs defaultValue="home" variant="underline">…</Tabs>`}
          >
            <Tabs defaultValue="home" variant="underline">
              <TabsList>
                <TabsTrigger value="home">Home</TabsTrigger>
                <TabsTrigger value="profile">Profile</TabsTrigger>
                <TabsTrigger value="contact">Contact</TabsTrigger>
              </TabsList>
              <TabsContent value="home">
                <CaptionText>{HOME_COPY}</CaptionText>
              </TabsContent>
              <TabsContent value="profile">
                <CaptionText>{PROFILE_COPY}</CaptionText>
              </TabsContent>
              <TabsContent value="contact">
                <CaptionText>{CONTACT_COPY}</CaptionText>
              </TabsContent>
            </Tabs>
          </TabsDemoCard>

          <TabsDemoCard
            id="enclosed"
            title="Enclosed Tabs"
            description="Enclosed rails for denser admin tooling."
            code={`<Tabs defaultValue="home" variant="enclosed">…</Tabs>`}
          >
            <Tabs defaultValue="home" variant="enclosed">
              <TabsList>
                <TabsTrigger value="home">Home</TabsTrigger>
                <TabsTrigger value="profile">Profile</TabsTrigger>
                <TabsTrigger value="contact">Contact</TabsTrigger>
              </TabsList>
              <TabsContent value="home">
                <CaptionText>{HOME_COPY}</CaptionText>
              </TabsContent>
              <TabsContent value="profile">
                <CaptionText>{PROFILE_COPY}</CaptionText>
              </TabsContent>
              <TabsContent value="contact">
                <CaptionText>{CONTACT_COPY}</CaptionText>
              </TabsContent>
            </Tabs>
          </TabsDemoCard>
        </div>

        <TabsDemoCard
          id="vertical"
          title="Vertical Alignment"
          description="Side rail tabs for settings-style layouts."
          code={`<Tabs defaultValue="home" orientation="vertical" variant="pills">…</Tabs>`}
        >
          <Tabs
            defaultValue="home"
            orientation="vertical"
            variant="pills"
            className="mehbub-tabs-vertical"
          >
            <TabsList>
              <TabsTrigger value="home">Home</TabsTrigger>
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="messages">Messages</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            <div className="mehbub-tabs-vertical-panels">
              <TabsContent value="home">
                <CaptionText>{HOME_COPY}</CaptionText>
              </TabsContent>
              <TabsContent value="profile">
                <CaptionText>{PROFILE_COPY}</CaptionText>
              </TabsContent>
              <TabsContent value="messages">
                <CaptionText>
                  How travel coupons make you a better planner. Why cultural
                  solutions are the new black.
                </CaptionText>
              </TabsContent>
              <TabsContent value="settings">
                <CaptionText>{CONTACT_COPY}</CaptionText>
              </TabsContent>
            </div>
          </Tabs>
        </TabsDemoCard>

        <TabsDemoCard
          id="footer-tabs"
          title="Footer Tabs"
          description="Tab rail placed below the panel body."
          code={`<Tabs defaultValue="home" variant="pills" className="mehbub-tabs-footer">…</Tabs>`}
        >
          <Tabs
            defaultValue="about"
            variant="pills"
            className="mehbub-tabs-footer"
          >
            <TabsContent value="home">
              <CaptionText>{HOME_COPY}</CaptionText>
            </TabsContent>
            <TabsContent value="about">
              <CaptionText>
                How travel coupons make you a better planner. Why cultural
                solutions are the new black. Why mom was right about travel
                insurance.
              </CaptionText>
            </TabsContent>
            <TabsContent value="services">
              <CaptionText>{PROFILE_COPY}</CaptionText>
            </TabsContent>
            <TabsList>
              <TabsTrigger value="home">Home</TabsTrigger>
              <TabsTrigger value="about">About</TabsTrigger>
              <TabsTrigger value="services">Services</TabsTrigger>
            </TabsList>
          </Tabs>
        </TabsDemoCard>

        <TabsDemoCard
          id="tab-style-rich"
          title="Tab Style — Rich Panels"
          description="Product, stats, and profile panels inside a single tab set."
          code={`<Tabs defaultValue="products" variant="enclosed">…</Tabs>`}
        >
          <Tabs defaultValue="products" variant="enclosed" size="md">
            <TabsList>
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="sales">Sales</TabsTrigger>
              <TabsTrigger value="profit">Profit</TabsTrigger>
              <TabsTrigger value="profile">Profile</TabsTrigger>
            </TabsList>
            <TabsContent value="products">
              <div className="mehbub-tabs-table-wrap">
                <table className="mehbub-tabs-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Name</th>
                      <th>Category</th>
                      <th>Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <Tag size="sm" tone="blue">
                          SW
                        </Tag>
                      </td>
                      <td>Stop Watch</td>
                      <td>Clocks</td>
                      <td>$1,299.00</td>
                    </tr>
                    <tr>
                      <td>
                        <Tag size="sm" tone="green">
                          CM
                        </Tag>
                      </td>
                      <td>Camera</td>
                      <td>Gadgets</td>
                      <td>$7,249.29</td>
                    </tr>
                    <tr>
                      <td>
                        <Tag size="sm" tone="amber">
                          SH
                        </Tag>
                      </td>
                      <td>Shoes</td>
                      <td>Footwear</td>
                      <td>$799.00</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </TabsContent>
            <TabsContent value="sales">
              <Stack gap="sm">
                {[
                  ["Clothing", "32,138"],
                  ["Furniture", "12,123"],
                  ["Electronics", "9,238"],
                  ["Food Products", "14,234"],
                  ["Home Appliances", "10,249"],
                ].map(([label, value]) => (
                  <Inline key={label} justify="between" align="center">
                    <CaptionText>{label}</CaptionText>
                    <strong>{value}</strong>
                  </Inline>
                ))}
              </Stack>
            </TabsContent>
            <TabsContent value="profit">
              <Stack gap="sm">
                {[
                  ["Clothing", "22.75%"],
                  ["Electronics", "42.24%"],
                  ["Furniture", "15.23%"],
                  ["Home Appliances", "15.14%"],
                  ["Food Products", "31.64%"],
                ].map(([label, value]) => (
                  <Inline key={label} justify="between" align="center">
                    <CaptionText>{label}</CaptionText>
                    <Tag size="sm" tone="green">
                      {value}
                    </Tag>
                  </Inline>
                ))}
              </Stack>
            </TabsContent>
            <TabsContent value="profile">
              <Inline gap="md" align="start" wrap>
                <Avatar name="Adam Smith" size="lg" />
                <Stack gap="xs">
                  <strong>Adam Smith</strong>
                  <CaptionText>UI/UX Developer · New Jersey</CaptionText>
                  <CaptionText>Phone: +1 555 0100</CaptionText>
                  <CaptionText>Email: design@example.com</CaptionText>
                </Stack>
              </Inline>
              <CaptionText className="mehbub-tabs-profile-copy">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. It has been the industry standard dummy text ever
                since the 1500s.
              </CaptionText>
            </TabsContent>
          </Tabs>
        </TabsDemoCard>

        <TabsDemoCard
          id="sizes"
          title="Tab Sizing"
          description="Small, medium, and large tab rails."
          code={`<Tabs size="sm" variant="pills">…</Tabs>`}
        >
          <Stack gap="md">
            {(["sm", "md", "lg"] as const).map((size) => (
              <Tabs key={size} defaultValue="a" variant="pills" size={size}>
                <TabsList>
                  <TabsTrigger value="a">Small panel</TabsTrigger>
                  <TabsTrigger value="b">{size.toUpperCase()}</TabsTrigger>
                  <TabsTrigger value="c">Third</TabsTrigger>
                </TabsList>
                <TabsContent value="a">
                  <CaptionText>Size {size} — first panel.</CaptionText>
                </TabsContent>
                <TabsContent value="b">
                  <CaptionText>Size {size} — second panel.</CaptionText>
                </TabsContent>
                <TabsContent value="c">
                  <CaptionText>Size {size} — third panel.</CaptionText>
                </TabsContent>
              </Tabs>
            ))}
          </Stack>
        </TabsDemoCard>
      </Stack>
    </WorkspaceRoute>
  );
}

function TabsDemoCard({
  id,
  title,
  description,
  code,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  code: string;
  children: ReactNode;
}) {
  const [showCode, setShowCode] = useState(false);

  return (
    <Card
      id={id}
      variant="outlined"
      padding="md"
      className="detail-card mehbub-element-card"
    >
      <CardHeader>
        <div className="detail-card-head-row">
          <div>
            <CardTitle className="mehbub-element-title">{title}</CardTitle>
            {description ? (
              <CardDescription>{description}</CardDescription>
            ) : null}
          </div>
          <button
            type="button"
            className="mehbub-show-code"
            aria-expanded={showCode}
            onClick={() => setShowCode((v) => !v)}
          >
            {showCode ? "Hide Code" : "Show Code"}
          </button>
        </div>
      </CardHeader>
      <div className="detail-stage mehbub-tabs-stage">{children}</div>
      {showCode ? (
        <pre className="detail-example-code">
          <code>{code}</code>
        </pre>
      ) : null}
    </Card>
  );
}
