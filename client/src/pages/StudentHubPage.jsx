import ScholarshipSection from '../components/student/ScholarshipSection'
import CareerResourcesSection from '../components/student/CareerResourcesSection'
import GovPortalsSection from '../components/student/GovPortalsSection'
import PrivatePlatformsSection from '../components/student/PrivatePlatformsSection'
import StudentHubHero from '../components/student/StudentHubHero'

export default function StudentHubPage() {
  return (
    <div className="bg-white dark:bg-slate-950">
      <StudentHubHero />
      <ScholarshipSection />
      <CareerResourcesSection />
      <GovPortalsSection />
      <PrivatePlatformsSection />
    </div>
  )
}
