import Empty from '../../ui/Empty';
import Table from '../../ui/Table';
import ProposalRow from './ProposalRow';
function ProposalsTable({ proposals }) {
  if (!proposals.length) return <Empty resourseName="درخواستی" />;
  return (
    <Table>
      <Table.Header>
        <th>#</th>
        <th>فریلنسر</th>
        <th>توضیحات</th>
        <th>زمان تحویل</th>
        <th>هزینه</th>
        <th>وضعیت</th>
        <th>عملیات</th>
      </Table.Header>
      <Table.Body>
        {proposals.map((proposals, index) => (
          <ProposalRow
            proposals={proposals}
            index={index}
            key={proposals._id}
          />
        ))}
      </Table.Body>
    </Table>
  );
}

export default ProposalsTable;
