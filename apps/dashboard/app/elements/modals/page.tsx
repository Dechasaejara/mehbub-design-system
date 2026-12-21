"use client";

import { useState, type MouseEvent, type ReactNode } from "react";
import {
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  CaptionText,
  Dialog,
  DialogContent,
  DialogTrigger,
  FormModal,
  Inline,
  Input,
  Stack,
} from "@dechasaejara/react";
import { WorkspaceRoute } from "../../_components/WorkspaceRoute";

const LONG_COPY = Array.from({ length: 12 }, (_, i) => (
  <CaptionText key={i}>
    Modal body line {i + 1}. How hotel deals can help you live a better life.
    How celebrity cruises aren&apos;t as bad as you think. How cultural
    solutions can help you predict the future.
  </CaptionText>
));

/**
 * Mehbub Modals & Closes studio — Dialog / FormModal primitives.
 * Reference layout inspired by admin modal demos (no third-party assets).
 */
export default function ModalsPage() {
  const [formOpen, setFormOpen] = useState(false);

  return (
    <WorkspaceRoute
      title="Modals & Closes"
      breadcrumb={[
        { label: "Elements", href: "/components" },
        { label: "Modals & Closes" },
      ]}
    >
      <Stack gap="lg" className="mehbub-elements mehbub-modals">
        <ModalDemoCard
          id="basic"
          title="Basic Modal"
          description="Standard dialog with title, body, and footer actions."
          code={`<Dialog>\n  <DialogTrigger asChild>\n    <Button>Launch demo modal</Button>\n  </DialogTrigger>\n  <DialogContent\n    title="Modal title"\n    description="A short description of this dialog."\n    footer={<>…</>}\n  >\n    …\n  </DialogContent>\n</Dialog>`}
        >
          <Dialog>
            <DialogTrigger asChild>
              <Button>Launch demo modal</Button>
            </DialogTrigger>
            <DialogContent
              title="Modal title"
              description="Use Dialog for confirmations and focused tasks above the page."
              footer={
                <ModalActions closeLabel="Close" confirmLabel="Save changes" />
              }
            >
              <CaptionText>
                Woohoo — you&apos;re reading this text in a Mehbub dialog.
              </CaptionText>
            </DialogContent>
          </Dialog>
        </ModalDemoCard>

        <ModalDemoCard
          id="static-backdrop"
          title="Static Backdrop"
          description="Escape does not dismiss; use Close or the header X."
          code={`<DialogContent closeOnEscape={false} title="Static backdrop">…</DialogContent>`}
        >
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="secondary">Launch static backdrop</Button>
            </DialogTrigger>
            <DialogContent
              closeOnEscape={false}
              title="Static backdrop"
              description="I will not close if you press Escape."
              footer={
                <ModalActions closeLabel="Close" confirmLabel="Understood" />
              }
            >
              <CaptionText>
                Dismiss with the Close button or the header control only.
              </CaptionText>
            </DialogContent>
          </Dialog>
        </ModalDemoCard>

        <div className="mehbub-modals-grid">
          <ModalDemoCard
            id="scrollable"
            title="Scrolling Long Content"
            description="Body scrolls when content exceeds the panel height."
            code={`<DialogContent scrollable title="Scrollable modal">…</DialogContent>`}
          >
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">Scrolling long content</Button>
              </DialogTrigger>
              <DialogContent
                scrollable
                title="Scrollable modal"
                footer={
                  <ModalActions
                    closeLabel="Close"
                    confirmLabel="Save changes"
                  />
                }
              >
                <Stack gap="sm">{LONG_COPY}</Stack>
              </DialogContent>
            </Dialog>
          </ModalDemoCard>

          <ModalDemoCard
            id="sizes"
            title="Modal Sizes"
            description="Small, medium, and large dialog widths."
            code={`<DialogContent size="sm" title="Small modal">…</DialogContent>`}
          >
            <Inline gap="sm" wrap>
              {(["sm", "md", "lg"] as const).map((size) => (
                <Dialog key={size}>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm">
                      {size.toUpperCase()}
                    </Button>
                  </DialogTrigger>
                  <DialogContent
                    size={size}
                    title={`${size.toUpperCase()} modal`}
                    footer={
                      <ModalActions closeLabel="Close" confirmLabel="OK" />
                    }
                  >
                    <CaptionText>
                      Dialog size=&quot;{size}&quot; — width scales with the
                      size token.
                    </CaptionText>
                  </DialogContent>
                </Dialog>
              ))}
            </Inline>
          </ModalDemoCard>
        </div>

        <ModalDemoCard
          id="hide-close"
          title="Footer-Only Close"
          description="Hide the header X; dismiss from footer actions."
          code={`<DialogContent hideCloseButton title="Confirm" footer={…}>…</DialogContent>`}
        >
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="secondary">Open without header close</Button>
            </DialogTrigger>
            <DialogContent
              hideCloseButton
              title="Confirm action"
              description="Use footer buttons to leave this dialog."
              footer={
                <ModalActions closeLabel="Cancel" confirmLabel="Confirm" />
              }
            >
              <CaptionText>
                Header close control is hidden via hideCloseButton.
              </CaptionText>
            </DialogContent>
          </Dialog>
        </ModalDemoCard>

        <ModalDemoCard
          id="form-modal"
          title="Form Modal"
          description="FormModal wraps Dialog with submit/cancel footer wiring."
          code={`<FormModal\n  open={open}\n  onOpenChange={setOpen}\n  title="Edit project"\n  submitLabel="Save changes"\n  onSubmit={(e) => { e.preventDefault(); setOpen(false); }}\n>\n  <Input label="Project name" />\n</FormModal>`}
        >
          <Button onClick={() => setFormOpen(true)}>Open form modal</Button>
          <FormModal
            open={formOpen}
            onOpenChange={setFormOpen}
            title="Edit project"
            description="Update the project name and save."
            submitLabel="Save changes"
            onSubmit={(event) => {
              event.preventDefault();
              setFormOpen(false);
            }}
          >
            <Input label="Project name" defaultValue="Mehbub Studio" />
          </FormModal>
        </ModalDemoCard>
      </Stack>
    </WorkspaceRoute>
  );
}

function ModalActions({
  closeLabel,
  confirmLabel,
}: {
  closeLabel: string;
  confirmLabel: string;
}) {
  const closeDialog = (event: MouseEvent<HTMLButtonElement>) => {
    event.currentTarget.closest("dialog")?.close();
  };

  return (
    <Inline gap="sm" justify="end">
      <Button type="button" variant="outline" onClick={closeDialog}>
        {closeLabel}
      </Button>
      <Button type="button" variant="primary" onClick={closeDialog}>
        {confirmLabel}
      </Button>
    </Inline>
  );
}

function ModalDemoCard({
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
      <div className="detail-stage mehbub-modals-stage">{children}</div>
      {showCode ? (
        <pre className="detail-example-code">
          <code>{code}</code>
        </pre>
      ) : null}
    </Card>
  );
}
