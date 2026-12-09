import { useContactStore } from '../../store/useContactStore';

const messages = {
  loading: 'Sending your message…',
  success: 'Message sent successfully.',
  error: 'Could not send your message. Please try again.',
};

export default function Notification() {
  const status = useContactStore(state => state.status);
  return <p role="status">{messages[status]}</p>;
}
