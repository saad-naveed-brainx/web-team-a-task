import React from 'react';

interface TaskListDisplayProps {
  briefId: string;
  tasks: string[];
}

const TaskListDisplay: React.FC<TaskListDisplayProps> = ({ briefId, tasks }) => {
  return (
    <div>
      <h2>Dev-Ready Tasks for Brief ID: {briefId}</h2>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
    </div>
  );
};

export default TaskListDisplay;
