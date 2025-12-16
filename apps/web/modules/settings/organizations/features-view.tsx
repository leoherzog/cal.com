"use client";

import { TeamOrgFeaturesSettings } from "@calcom/features/feature-opt-in/components/TeamOrgFeaturesSettings";
import SettingsHeader from "@calcom/features/settings/appDir/SettingsHeader";
import { useLocale } from "@calcom/lib/hooks/useLocale";

interface OrganizationFeaturesViewProps {
  organizationId: number;
}

const OrganizationFeaturesView = ({ organizationId }: OrganizationFeaturesViewProps) => {
  const { t } = useLocale();

  return (
    <SettingsHeader
      title={t("features")}
      description={t("feature_opt_in_org_description")}
      borderInShellHeader={true}>
      <TeamOrgFeaturesSettings entityId={organizationId} entityType="organization" />
    </SettingsHeader>
  );
};

export default OrganizationFeaturesView;
