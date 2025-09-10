import Table from '../../ui/Table';
import truncateText from '../../utils/truncateText';
import { toPersianNumbersWithComma } from '../../utils/toPersianNumber';
import { useState } from 'react';
import Modal from '../../ui/Modal';
import ChangeProposalStatus from './ChangeProposalStatus';

const statusStyle = [
  {
    label: 'رد شده',
    className: 'badge--danger',
  },
  {
    label: 'در انتظار تایید',
    className: 'badge--secondary',
  },
  {
    label: 'تایید شده',
    className: 'badge--success',
  },
];

function ProposalRow({ proposals, index }) {
  const { user, status } = proposals;
  const [open, setOpen] = useState(false);

  return (
    <Table.Row>
      <td>{index + 1}</td>
      <td>{user.name}</td>
      <td>
        <p>{truncateText(proposals.description, 50)}</p>
      </td>
      <td>{proposals.duration} روز</td>
      <td>{toPersianNumbersWithComma(proposals.price)}</td>
      <td>
        <span className={`badge ${statusStyle[status].className}`}>
          {statusStyle[status].label}
        </span>
      </td>
      <td>
        <Modal
          title="تغییر وضعیت درخواست"
          open={open}
          onClose={() => setOpen(false)}
        >
          <ChangeProposalStatus
            proposalId={proposals._id}
            onClose={() => setOpen(false)}
          />
        </Modal>
        <button onClick={() => setOpen(true)}>تغییر وضعیت</button>
      </td>
    </Table.Row>
  );
}

export default ProposalRow;
