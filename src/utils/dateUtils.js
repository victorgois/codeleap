import { formatDistanceToNow } from 'date-fns';

export const formatDate = (dateString) => {
  if (!dateString) {
    return 'Unknown date';
  }

  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return 'Unknown date';
    }
    return formatDistanceToNow(date, { addSuffix: true });
  } catch (e) {
    return 'Unknown date';
  }
};
