import styled from "styled-components";

const FilterBox = styled.div`
  margin: 12px 0;
`;

const Select = styled.select`
  padding: 6px 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
`;

const Filter = ({ status, setStatus }) => {
  return (
    <FilterBox>
      <label style={{ marginRight: "8px" }}>Filter:</label>
      <Select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="all">All</option>
        <option value="pending">Pending</option>
        <option value="in-progress">In progress</option>
        <option value="completed">Completed</option>
      </Select>
    </FilterBox>
  );
};

export default Filter;
