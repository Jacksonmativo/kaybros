import CompanyProfile from '@/components/pages/CompanyProfile'
import { createPageMetadata } from '../seo'

export const metadata = {
  ...createPageMetadata({
    title: 'Company Profile',
    description:
      'Explore KAYBROS Spacialmetric Limited’s company profile, services, expertise, values, and approach to construction, engineering, geotechnical, and mining projects.',
    path: '/company-profile',
  }),
  title: {
    absolute: 'Company Profile | KAYBROS Spacialmetric Limited',
  },
}

export default function CompanyProfilePage() {
  return <CompanyProfile />
}
