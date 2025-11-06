import React from "react";

interface Props {
  count: number;
  done: number;
}

const TodoCounter: React.FC<Props> = ({ count, done }) => {
  return (
    <p>
      You have done {done} out of {count} todos
    </p>
  );
};

export default TodoCounter;
