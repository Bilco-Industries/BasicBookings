-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_event" (
    "eventId" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "groupId" INTEGER NOT NULL,
    "allDay" BOOLEAN NOT NULL DEFAULT false,
    "rrule" TEXT,
    "title" TEXT NOT NULL,
    "start" DATETIME NOT NULL,
    "end" DATETIME,
    CONSTRAINT "event_groupId_fkey" FOREIGN KEY ("groupId") REFERENCES "group" ("groupId") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_event" ("allDay", "end", "eventId", "groupId", "rrule", "start", "title") SELECT "allDay", "end", "eventId", "groupId", "rrule", "start", "title" FROM "event";
DROP TABLE "event";
ALTER TABLE "new_event" RENAME TO "event";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
