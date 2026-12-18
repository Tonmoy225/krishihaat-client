import { FaChartPie, FaBagShopping, FaCreditCard, FaUser, FaPlus, FaBoxesStacked, FaSeedling, FaUsers, FaLayerGroup, FaMoneyBillTransfer } from 'react-icons/fa6';

const profile = { href: '/dashboard/profile', label: 'Profile', icon: FaUser };

export const menus = {
  user: [
    { href: '/dashboard/user', label: 'Overview', icon: FaChartPie },
    { href: '/dashboard/user/orders', label: 'My Orders', icon: FaBagShopping },
    { href: '/dashboard/user/payments', label: 'Payments', icon: FaCreditCard },
    profile,
  ],
  operator: [
    { href: '/dashboard/operator', label: 'Overview', icon: FaChartPie },
    { href: '/dashboard/operator/add-batch', label: 'Add Batch', icon: FaPlus },
    { href: '/dashboard/operator/my-batches', label: 'My Batches', icon: FaBoxesStacked },
    profile,
  ],
  admin: [
    { href: '/dashboard/admin', label: 'Overview', icon: FaChartPie },
    { href: '/dashboard/admin/crops', label: 'Crops', icon: FaSeedling },
    { href: '/dashboard/admin/users', label: 'Users', icon: FaUsers },
    { href: '/dashboard/admin/batches', label: 'All Batches', icon: FaLayerGroup },
    { href: '/dashboard/admin/transactions', label: 'Transactions', icon: FaMoneyBillTransfer },
    profile,
  ],
};