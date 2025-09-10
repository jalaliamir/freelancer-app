import { HiCollection, HiUsers, HiOutlineViewGrid } from 'react-icons/hi';
import Stat from './Stat';

function Stats({ proposals, users, projects }) {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2  lg:grid-cols-3 ">
      <Stat
        color="yellow"
        title="کاربران"
        value={users}
        icon={<HiUsers className="w-20 h-20" />}
      />
      <Stat
        color="primary"
        title="پروپوزال  ها"
        value={proposals}
        icon={<HiOutlineViewGrid className="w-20 h-20" />}
      />
      <Stat
        color="green"
        title="پروژه ها"
        value={projects}
        icon={<HiCollection className="w-20 h-20" />}
      />
    </div>
  );
}

export default Stats;
