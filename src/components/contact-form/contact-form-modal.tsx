import { Dispatch, Fragment, SetStateAction, useState } from "react";

import { Dialog, Transition } from "@headlessui/react";
import { type FormikHelpers } from "formik";
import { MailIcon, XIcon } from "lucide-react";

import ContactForm, {
  type ContactFormValues,
} from "@/components/contact-form/contact-form";
import ContactMailToast, {
  type MailSentToastState,
} from "@/components/contact-form/contact-mail-toast";
import { siteMetadata } from "@/data/siteMetaData.mjs";

export interface ContactFormModelProps {
  showModal: boolean;
  setShowModal: Dispatch<SetStateAction<boolean>>;
}

async function sendViaFormSubmit(values: ContactFormValues) {
  const response = await fetch(
    `https://formsubmit.co/ajax/${siteMetadata.email}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: values.name,
        email: values.email,
        _replyto: values.email,
        _subject: `Portfolio: ${values.subject}`,
        _template: "table",
        message: values.message,
      }),
    },
  );

  const data = (await response.json().catch(() => null)) as {
    success?: boolean | string;
    message?: string;
  } | null;

  if (response.ok && (data?.success === true || data?.success === "true")) {
    return { ok: true as const, message: "Successfully sent email" };
  }

  return {
    ok: false as const,
    message:
      data?.message || "Unable to send email right now. Please email directly.",
  };
}

export default function ContactFormModal({
  showModal,
  setShowModal,
}: ContactFormModelProps) {
  const [isSendingMail, setIsSendingMail] = useState(false);
  const [toastState, setToastState] = useState<MailSentToastState>({
    type: null,
    value: false,
    message: "",
  });

  const handleSubmit = async (
    values: ContactFormValues,
    { resetForm }: FormikHelpers<ContactFormValues>,
  ) => {
    setIsSendingMail(true);
    try {
      const response = await fetch("/api/sendmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (response.ok) {
        setToastState({
          type: "success",
          value: true,
          message: "Successfully sent email",
        });
        resetForm();
        setShowModal(false);
        return;
      }

      if (response.status === 429) {
        setToastState({
          type: "warning",
          value: true,
          message: "Rate Limiter: Only 5 email per hour",
        });
        return;
      }

      // Static exports (output: "export") or unconfigured local Nodemailer fall back to FormSubmit
      const fallbackResult = await sendViaFormSubmit(values);
      if (fallbackResult.ok) {
        setToastState({
          type: "success",
          value: true,
          message: fallbackResult.message,
        });
        resetForm();
        setShowModal(false);
      } else {
        setToastState({
          type: "failure",
          value: true,
          message: fallbackResult.message,
        });
      }
    } catch {
      try {
        const fallbackResult = await sendViaFormSubmit(values);
        if (fallbackResult.ok) {
          setToastState({
            type: "success",
            value: true,
            message: fallbackResult.message,
          });
          resetForm();
          setShowModal(false);
          return;
        }
        setToastState({
          type: "failure",
          value: true,
          message: fallbackResult.message,
        });
      } catch {
        setToastState({
          type: "failure",
          value: true,
          message: "Oop! Unable to send email",
        });
      }
    } finally {
      setIsSendingMail(false);
    }
  };

  return (
    <>
      <Transition show={showModal} as={Fragment}>
        <Dialog
          as="div"
          className="z-[999999]"
          onClose={() => setShowModal(false)}
        >
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-zinc-600/30 backdrop-blur-md" />
          </Transition.Child>
          <div className="fixed inset-0 z-[9999] flex items-center justify-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 top-full"
              enterTo="opacity-100 top-16"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 top-16"
              leaveTo="opacity-0 top-full"
            >
              <Dialog.Panel className="absolute m-4 w-[95%] max-w-xl overflow-y-auto rounded-2xl border-2 border-accent/20 bg-accent px-6 py-8 shadow-lg shadow-accent/10 md:px-10 md:py-16">
                <div className="flex items-center justify-between">
                  <Dialog.Title className="flex items-center gap-1 text-2xl font-semibold text-background sm:gap-2 md:text-4xl">
                    <MailIcon className="h-8 w-8 sm:h-10 sm:w-10" />
                    <span>Send Message</span>
                  </Dialog.Title>
                  <button
                    type="button"
                    aria-label="Close contact dialog"
                    className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-accent bg-background p-2 text-sm text-accent transition-transform hover:scale-[1.05] hover:bg-background"
                    onClick={() => setShowModal(false)}
                  >
                    <XIcon className="h-full w-full text-accent" />
                  </button>
                </div>
                <ContactForm
                  isSubmitting={isSendingMail}
                  handleSubmit={handleSubmit}
                />
                <p className="mt-4 text-center text-xs text-background/80">
                  Or email directly at{" "}
                  <a
                    href={`mailto:${siteMetadata.email}`}
                    className="font-semibold underline underline-offset-2 hover:text-background"
                  >
                    {siteMetadata.email}
                  </a>
                </p>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition>
      <ContactMailToast toastState={toastState} showToast={setToastState} />
    </>
  );
}
