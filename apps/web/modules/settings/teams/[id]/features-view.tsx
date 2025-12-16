"use client";

import { TeamOrgFeaturesSettings } from "@calcom/features/feature-opt-in/components/TeamOrgFeaturesSettings";
import SettingsHeader from "@calcom/features/settings/appDir/SettingsHeader";
import { useLocale } from "@calcom/lib/hooks/useLocale";

interface TeamFeaturesViewProps {
  teamId: number;
}

const TeamFeaturesView = ({ teamId }: TeamFeaturesViewProps) => {
  const { t } = useLocale();

  return (
    <SettingsHeader
      title={t("features")}
      description={t("feature_opt_in_team_description")}
      borderInShellHeader={true}>
      <TeamOrgFeaturesSettings entityId={teamId} entityType="team" />
    </SettingsHeader>
  );
};

export default TeamFeaturesView;
