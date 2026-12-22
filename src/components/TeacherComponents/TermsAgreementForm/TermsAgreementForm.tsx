import { ChangeEvent, FC, useState } from "react";
import {
  Control,
  Controller,
  FieldErrors,
  UseFormRegister,
  UseFormTrigger,
} from "react-hook-form";
import {
  OakFlex,
  OakHeading,
  OakP,
  OakBox,
  OakLink,
  OakTextInput,
  OakJauntyAngleLabel,
  OakOption,
  OakSelect,
  parseSpacing,
} from "@oaknational/oak-components";

import FieldError from "@/components/SharedComponents/FieldError";
import ResourcePageDetailsCompleted from "@/components/TeacherComponents/ResourcePageDetailsCompleted";
import ResourcePageSchoolDetails from "@/components/TeacherComponents/ResourcePageSchoolDetails";
import ResourcePageTermsAndConditionsCheckbox from "@/components/TeacherComponents/ResourcePageTermsAndConditionsCheckbox";
import {
  getEmailFieldErrorAriaProps,
  SHARE_FORM_ERROR_IDS,
} from "@/components/TeacherComponents/helpers/downloadAndShareHelpers/shareDownloadFormErrorIds";
import { ResourceFormValues } from "@/components/TeacherComponents/types/downloadAndShare.types";
import { resolveOakHref } from "@/common-lib/urls";
import { NEWSLETTER_COUNT } from "@/components/GenericPagesComponents/NewsletterForm/newsletterConstants";
import { eduRoleTypeOptions } from "@/components/GenericPagesComponents/NewsletterForm/NewsletterForm";

export type TermsAgreementFormProps = {
  form: {
    control: Control<ResourceFormValues>;
    register: UseFormRegister<ResourceFormValues>;
    errors: FieldErrors<ResourceFormValues>;
    trigger: UseFormTrigger<ResourceFormValues>;
  };
  isLoading?: boolean;
  email?: string;
  schoolId?: string;
  schoolName?: string;
  setSchool?: (school: string) => void;
  eduRole?: string;
  showSavedDetails?: boolean;
  handleEditDetailsCompletedClick?: () => void;
  showPostAlbCopyright?: boolean;
  oglCopyrightYear: string;
  useDownloadPageLayout?: boolean;
  showRole?: boolean;
};

const TermsAgreementForm: FC<TermsAgreementFormProps> = ({
  form,
  isLoading = false,
  email = "",
  schoolId = "",
  schoolName = "",
  setSchool = () => {},
  eduRole,
  showSavedDetails = false,
  handleEditDetailsCompletedClick = () => {},
  useDownloadPageLayout = false,
  showRole = false,
}) => {
  const [emailHasFocus, setEmailHasFocus] = useState(false);
  const { ref, ...emailProps } = form.register("email");
  const hasEmailError = Boolean(form.errors?.email);

  return (
    <>
      {!useDownloadPageLayout && (
        <OakHeading
          tag="h2"
          $font={["heading-6", "heading-5"]}
          $mb={["spacing-24", "spacing-32"]}
        >
          <OakFlex $alignItems={"center"} $gap={"spacing-12"}>
            Your details
          </OakFlex>
        </OakHeading>
      )}
      {form?.errors.school && (
        <FieldError ariaLive="polite" id={SHARE_FORM_ERROR_IDS.school}>
          {form.errors.school?.message}
        </FieldError>
      )}
      {isLoading && (
        <OakP $mb={"spacing-24"} data-testid="loading">
          Loading...
        </OakP>
      )}
      {!isLoading && (
        <OakFlex $flexDirection="column" $gap={"spacing-24"}>
          {showSavedDetails ? (
            <ResourcePageDetailsCompleted
              email={email}
              school={schoolName}
              eduRole={showRole ? eduRole : undefined}
              onEditClick={handleEditDetailsCompletedClick}
            />
          ) : (
            <OakBox
              $maxWidth={
                useDownloadPageLayout
                  ? null
                  : [null, "spacing-480", "spacing-480"]
              }
            >
              <ResourcePageSchoolDetails
                errors={form.errors}
                setSchool={setSchool}
                initialValue={schoolId ?? undefined}
                withHomeschool={true}
                initialSchoolName={
                  schoolName?.length &&
                  schoolName?.length > 0 &&
                  schoolName !== "notListed"
                    ? schoolName.charAt(0).toUpperCase() + schoolName.slice(1)
                    : undefined
                }
              />
              {showRole && (
                <Controller
                  control={form.control}
                  name="eduRole"
                  render={({ field, fieldState: { error } }) => (
                    <OakBox $mb="spacing-48">
                      {error && (
                        <FieldError id="edu-role-error">
                          {error.message}
                        </FieldError>
                      )}
                      <OakBox $position="relative" onBlur={field.onBlur}>
                        <OakJauntyAngleLabel
                          as="label"
                          label="Role (optional)"
                          htmlFor="edu-role"
                          $color={error ? "text-inverted" : "text-primary"}
                          $background={
                            error ? "bg-error" : "bg-decorative5-main"
                          }
                          $font="heading-7"
                          $position="absolute"
                          $left="spacing-4"
                          $zIndex="in-front"
                          $borderRadius="border-radius-square"
                          style={{ top: `-${parseSpacing("spacing-20")}` }}
                        />
                        <OakSelect
                          id="edu-role"
                          name={field.name}
                          value={field.value ?? ""}
                          onChange={(event) =>
                            field.onChange(event.currentTarget.value)
                          }
                          $display="block"
                          validity={error ? "invalid" : undefined}
                          aria-describedby={
                            error ? "edu-role-error" : undefined
                          }
                        >
                          <OakOption asDefault value="" disabled>
                            Select your role
                          </OakOption>
                          {eduRoleTypeOptions.map((option) => (
                            <OakOption key={option.value} value={option.value}>
                              {option.label}
                            </OakOption>
                          ))}
                        </OakSelect>
                      </OakBox>
                    </OakBox>
                  )}
                />
              )}
              <OakFlex
                $position="relative"
                $flexDirection="column"
                ref={ref}
                $mb="spacing-16"
              >
                {hasEmailError && (
                  <FieldError
                    id={SHARE_FORM_ERROR_IDS.email}
                    withoutMarginBottom
                  >
                    {form.errors.email?.message}
                  </FieldError>
                )}
                <OakJauntyAngleLabel
                  label={"Email (optional)"}
                  as="label"
                  $color={
                    hasEmailError || emailHasFocus
                      ? "text-inverted"
                      : "text-primary"
                  }
                  htmlFor={"email"}
                  id={"email-label"}
                  $font={"heading-7"}
                  $background={
                    hasEmailError
                      ? "bg-error"
                      : emailHasFocus
                        ? "bg-inverted"
                        : "bg-decorative5-main"
                  }
                  $zIndex="in-front"
                  $position="absolute"
                  $left={"spacing-4"}
                  style={{ top: `-${parseSpacing("spacing-20")}` }}
                  $borderRadius="border-radius-square"
                  data-testid="jaunty-label"
                />
                <OakTextInput
                  id={"email"}
                  {...emailProps}
                  data-testid="inputEmail"
                  autoComplete="email"
                  placeholder="Enter email address here"
                  onFocus={() => setEmailHasFocus(true)}
                  onBlur={(e) => {
                    void emailProps.onBlur(e);
                    setEmailHasFocus(false);
                  }}
                  {...getEmailFieldErrorAriaProps(hasEmailError)}
                  $pv="spacing-0"
                  wrapperWidth="100%"
                  $height="spacing-56"
                />
              </OakFlex>
              <OakBox
                $font="body-3"
                $mb={"spacing-48"}
                data-testid="newsletter-policy"
              >
                Join over {NEWSLETTER_COUNT} teachers and get free resources and
                other helpful content by email. Oak is free, and always will be.
                Unsubscribe at any time. Read our{" "}
                <OakLink
                  href={resolveOakHref({
                    page: "legal",
                    legalSlug: "privacy-policy",
                  })}
                  target="_blank"
                  iconName="external"
                  isTrailingIcon
                >
                  privacy policy
                </OakLink>
                .
              </OakBox>
              <Controller
                control={form.control}
                name="terms"
                render={({ field: { value, onChange, name, onBlur } }) => {
                  const onChangeHandler = (
                    e: ChangeEvent<HTMLInputElement>,
                  ) => {
                    onChange(e.target.checked);
                    void form.trigger();
                  };
                  return (
                    <ResourcePageTermsAndConditionsCheckbox
                      name={name}
                      checked={Boolean(value)}
                      onChange={onChangeHandler}
                      onBlur={onBlur}
                      id={"terms"}
                      errorMessage={form.errors?.terms?.message}
                    />
                  );
                }}
              />
            </OakBox>
          )}
        </OakFlex>
      )}
    </>
  );
};

export default TermsAgreementForm;
