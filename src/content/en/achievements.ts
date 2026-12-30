import type { Achievements } from "@/features/achievements/types";

/**
 * 영어판 수상 · 활동. Supabase 테이블에는 한국어만 있어 영어는 이 번역본을 쓴다.
 * 수상 · 활동을 추가하면 seed-data.ts와 이 파일을 함께 고친다(display_order 짝은 테스트가 검사한다).
 */
export const achievements: Achievements = {
  awards: [
    { displayOrder: 1, periodLabel: "Winter break 2025", title: "School Level-Up Project, 3rd place", project: "Jichini" },
    { displayOrder: 2, periodLabel: "Spring 2026", title: "School APC Club Hackathon, 3rd place", project: "DevPrep" },
    { displayOrder: 3, periodLabel: "Spring 2026", title: "School Capstone Project, Grand Prize", project: "CapTeam" },
    { displayOrder: 4, periodLabel: "Spring 2026", title: "School Hackathon, Troubleshooting Award", project: "LogGuard" },
    { displayOrder: 5, periodLabel: "Fall 2026", title: "Yeosu Hackathon, IITP President's Award", project: "Baljukok" },
    { displayOrder: 6, periodLabel: "Fall 2026", title: "Andong SW·AI Education Hackathon (Ministry of Education), Creative Convergence Award (1st place)", project: "Wiheomhae" },
  ],
  activities: [
    { displayOrder: 1, periodLabel: "2025.08", category: "Trip abroad", title: "Training trip to Singapore" },
    { displayOrder: 2, periodLabel: "2025.09", category: "School", title: "School project competition" },
    { displayOrder: 3, periodLabel: "2026.01", category: "Trip abroad", title: "Training trip to Silicon Valley, USA" },
    { displayOrder: 4, periodLabel: "2026.07", category: "School", title: "School portfolio competition" },
    { displayOrder: 5, periodLabel: "2026.07", category: "School", title: "APC club hackathon" },
    { displayOrder: 6, periodLabel: "2026.09", category: "Talk", title: "Speaker at the Ieum Conference — how I learned development" },
    { displayOrder: 7, periodLabel: "2026.10", category: "Exchange", title: "Exchange with Chiba Commercial High School, Japan" },
    {
      displayOrder: 8,
      periodLabel: "2026.10",
      category: "Outside school",
      title: "Built a citizen-opinion service and presented it in person to Rep. Cho Jung-hoon for feedback (team StarBurst)",
    },
  ],
};
