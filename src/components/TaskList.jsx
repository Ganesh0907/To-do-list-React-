import TaskItem from "./TaskItem";
import { useTasks } from "../context/TaskContext";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

export default function TaskList() {
  const { tasks, reorderTasks } = useTasks();

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const newOrder = Array.from(tasks);
    const [moved] = newOrder.splice(result.source.index, 1);
    newOrder.splice(result.destination.index, 0, moved);

    reorderTasks(newOrder);
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="taskList">
        {(provided) => (
          <div {...provided.droppableProps} ref={provided.innerRef}>
            {tasks.map((task, index) => (
              <Draggable key={task.id} draggableId={task.id.toString()} index={index}>
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                  >
                    <TaskItem task={task} />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
}
