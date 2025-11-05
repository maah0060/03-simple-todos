import React from "react";

interface Props {
  count: number;
}

const TodoCounter: React.FC<Props> = ({ count }) => {
  return <p>You have {count} todos</p>;
};

export default TodoCounter;
