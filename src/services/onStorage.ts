export const onStorage = (event: StorageEvent) => {
  if (event.key === 'reading-list') {
    return event.newValue ? JSON.parse(event.newValue) : []
  }
};
