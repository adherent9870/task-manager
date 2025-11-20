import styled from "styled-components";

const Wrap = styled.div`
  margin-top: 16px;
  display: flex;
  gap: 6px;
`;

const Btn = styled.button`
  padding: 6px 10px;
  border: 1px solid #ccc;
  background: ${({ active }) => (active ? "#0077ff" : "#f5f5f5")};
  color: ${({ active }) => (active ? "white" : "black")};
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background: ${({ active }) => (active ? "#005fcc" : "#e5e5e5")};
  }
`;

const Pagination = ({ total, limit, page, setPage }) => {
  const totalPages = Math.ceil(total / limit);

  if (totalPages <= 1) return null;

  const pages = [...Array(totalPages).keys()].map((i) => i + 1);

  return (
    <Wrap>
      <Btn onClick={() => page > 1 && setPage(page - 1)}>Prev</Btn>

      {pages.map((num) => (
        <Btn key={num} active={page === num} onClick={() => setPage(num)}>
          {num}
        </Btn>
      ))}

      <Btn onClick={() => page < totalPages && setPage(page + 1)}>Next</Btn>
    </Wrap>
  );
};

export default Pagination;
