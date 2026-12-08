const formatter = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function formatPublicationDate(date: string) {
  return formatter.format(new Date(date));
}
