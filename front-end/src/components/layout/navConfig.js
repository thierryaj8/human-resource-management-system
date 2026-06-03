export const navGroups = [
  {
    title: 'Overview',
    items: [
      { to: '/dashboard', label: 'Dashboard', icon: '⊞' }
    ]
  },
  {
    title: 'Management',
    items: [
      { to: '/departments', label: 'Departments', icon: '🏢' },
      { to: '/positions', label: 'Positions', icon: '💼' },
      { to: '/employees', label: 'Employees', icon: '👥' }
    ]
  },
  {
    title: 'Reports & Users',
    items: [
      { to: '/reports', label: 'Leave Report', icon: '📊' }
    ]
  },
  {
    title: 'Account',
    items: [
      { to: '/profile', label: 'Profile', icon: '👤' }
    ]
  }
];

export const allNavItems = navGroups.flatMap((group) => group.items);

export function getPageTitle(pathname) {
  const item = allNavItems.find((nav) => nav.to === pathname);
  return item?.label || 'HRMS';
}
