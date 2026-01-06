import { formatDistanceToNow } from 'date-fns';

export const formatDate = (dateString) => {
  try {
    const date = new Date(dateString);
    return formatDistanceToNow(date, { addSuffix: true });
  } catch (e) {
    return 'Unknown date';
  }
};
