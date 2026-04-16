import { useDraggable } from '@dnd-kit/react';

function Draggable() {
  const { ref } = useDraggable({
    id: 'draggable',
  });

  return <button className='btn btn-primary' ref={ref}>Draggable</button>;
}
export default Draggable;