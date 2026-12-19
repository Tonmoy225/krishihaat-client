export const formatDate = (d) =>
  new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Dhaka' });

export const formatBDT = (n) => `BDT ${Number(n).toLocaleString('en-US')}`;