import { _generateMetadata } from "app/_utils";
import { redirect } from "next/navigation";

import OrganizationFeaturesView from "~/settings/organizations/features-view";

import { validateUserHasOrgAdmin } from "../../actions/validateUserHasOrgAdmin";

export const generateMetadata = async () =>
  await _generateMetadata(
    (t) => t("features"),
    (t) => t("feature_opt_in_org_description"),
    undefined,
    undefined,
    "/settings/organizations/features"
  );

const Page = async () => {
  const session = await validateUserHasOrgAdmin();

  if (!session?.user.profile?.organizationId) {
    return redirect("/settings/profile");
  }

  return <OrganizationFeaturesView organizationId={session.user.profile.organizationId} />;
};

export default Page;
