import {
  HiCollection,
  HiHome,
  HiUser,
  HiOutlineViewGrid,
} from 'react-icons/hi';
import AppLayout from '../../ui/AppLayout';
import Sidebar from '../../ui/Sidebar';
import CustomNavLink from '../../ui/CustomNavLink';

function AdminLayout() {
  return (
    <AppLayout>
      <Sidebar>
        <CustomNavLink to="dashboard">
          <HiHome />
          <span>داشبورد</span>
        </CustomNavLink>
        <CustomNavLink to="users">
          <HiUser />
          <span>کاربران</span>
        </CustomNavLink>

        <CustomNavLink to="projects">
          <HiOutlineViewGrid />
          <span>پروژه ها</span>
        </CustomNavLink>

        <CustomNavLink to="proposals">
          <HiCollection />
          <span>پروپورال ها</span>
        </CustomNavLink>
      </Sidebar>
    </AppLayout>
  );
}

export default AdminLayout;
