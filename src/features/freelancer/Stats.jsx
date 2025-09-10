import {
  HiCollection,
  HiCurrencyDollar,
  HiOutlineViewGrid,
} from 'react-icons/hi';
import Stat from './Stat';
import { toPersianNumbersWithComma } from '../../utils/toPersianNumber';

function Stats({ proposals }) {
  const numOfProposals = proposals.length;
  const AcceptedProposals = proposals.filter((p) => p.status === 2);

  const balance = AcceptedProposals.reduce((acc, curr) => curr.price + acc, 0);

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2  lg:grid-cols-3 ">
      <Stat
        color="primary"
        title="درخواست ها"
        value={numOfProposals}
        icon={<HiOutlineViewGrid className="w-20 h-20" />}
      />
      <Stat
        color="green"
        title="درخواست های تایید شده"
        value={AcceptedProposals.length}
        icon={<HiCurrencyDollar className="w-20 h-20" />}
      />
      <Stat
        color="yellow"
        title="کیف پول"
        value={toPersianNumbersWithComma(balance)}
        icon={<HiCollection className="w-20 h-20" />}
      />
    </div>
  );
}

export default Stats;
