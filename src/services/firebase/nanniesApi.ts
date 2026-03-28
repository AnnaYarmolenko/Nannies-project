// import {
//   ref,
//   get,
//   query,
//   orderByChild,
//   limitToFirst,
//   limitToLast,
//   startAt,
//   endAt,
// } from "firebase/database";
// import { db } from "../firebase/firebase";
// import type { NannyWithId } from "../../types/nanny";

// export type SortDirection = "A to Z" | "Z to A";

// export type Filter =
//   | "Less than 17$"
//   | "Greater than 17$"
//   | "Popular"
//   | "Not popular"
//   | "Show all";

// export type SortBy = "name" | "price_per_hour" | "rating";

// export type Cursor = {
//   value: string | number;
//   key: string;
// } | null;

// export type NanniesPageResult = {
//   nannies: NannyWithId[];
//   nextCursor: Cursor;
// };

// export async function fetchNanniesPage(
//   pageSize: number,
//   cursor: Cursor,
//   sortBy: SortBy,
//   sortDirection: SortDirection,
//   filter: Filter
// ): Promise<NanniesPageResult> {
//   let baseQuery;
//   let orderField: SortBy;

//   // 🔹 1. Фильтры + сортировка
//   switch (filter) {
//     case "Less than 17$":
//       orderField = "price_per_hour";
//       baseQuery = query(
//         ref(db, "nannies"),
//         orderByChild(orderField),
//         endAt(16.99)
//       );
//       break;

//     case "Greater than 17$":
//       orderField = "price_per_hour";
//       baseQuery = query(
//         ref(db, "nannies"),
//         orderByChild(orderField),
//         startAt(17)
//       );
//       break;

//     case "Popular":
//       orderField = "rating";
//       baseQuery = query(
//         ref(db, "nannies"),
//         orderByChild(orderField),
//         startAt(4.7)
//       );
//       break;

//     case "Not popular":
//       orderField = "rating";
//       baseQuery = query(
//         ref(db, "nannies"),
//         orderByChild(orderField),
//         endAt(4.6999)
//       );
//       break;

//     case "Show all":
//     default:
//       orderField = sortBy;
//       baseQuery = query(ref(db, "nannies"), orderByChild(orderField));
//       break;
//   }

//   // 🔹 2. Пагинация через value + key (КЛЮЧЕВОЕ!)
//   let finalQuery;

//   if (!cursor) {
//     finalQuery =
//       sortDirection === "A to Z"
//         ? query(baseQuery, limitToFirst(pageSize))
//         : query(baseQuery, limitToLast(pageSize));
//   } else {
//     finalQuery =
//       sortDirection === "A to Z"
//         ? query(
//             baseQuery,
//             startAt(cursor.value, cursor.key),
//             limitToFirst(pageSize + 1)
//           )
//         : query(
//             baseQuery,
//             endAt(cursor.value, cursor.key),
//             limitToLast(pageSize + 1)
//           );
//   }

//   // 🔹 3. Запрос
//   const snap = await get(finalQuery);

//   if (!snap.exists()) {
//     return { nannies: [], nextCursor: null };
//   }

//   // 🔹 4. Преобразование
//   const nannies: NannyWithId[] = [];

//   snap.forEach((child) => {
//     const data = child.val();

//     nannies.push({
//       id: child.key!,
//       ...data,
//       price_per_hour: Number(data.price_per_hour),
//       rating: Number(data.rating),
//     });
//   });

//   // 🔹 5. Убираем дубликат (ТОЧНО по ключу!)
//   if (cursor) {
//     if (sortDirection === "A to Z") {
//       nannies.shift();
//     } else {
//       nannies.pop();
//     }
//   }

//   // 🔹 6. Разворачиваем при Z → A
//   if (sortDirection === "Z to A") {
//     nannies.reverse();
//   }

//   // 🔹 7. Курсор
//   const last = nannies[nannies.length - 1];

//   let nextCursor: Cursor = null;

//   if (last) {
//     nextCursor = {
//       value: last[orderField],
//       key: last.id,
//     };
//   }

//   return { nannies, nextCursor };
// }

import {
  ref,
  get,
  query,
  orderByChild,
  limitToFirst,
  limitToLast,
  startAt,
  endAt,
} from 'firebase/database';
import { db } from '../firebase/firebase';
import type { NannyWithId } from '../../types/nanny';

export type SortDirection = 'A to Z' | 'Z to A';

export type Filter =
  | 'Less than 17$'
  | 'Greater than 17$'
  | 'Popular'
  | 'Not popular'
  | 'Show all';

export type SortBy = 'name' | 'price_per_hour' | 'rating';

export type Cursor = {
  value: string | number;
  key: string;
} | null;

export type NanniesPageResult = {
  nannies: NannyWithId[];
  nextCursor: Cursor;
};

export async function fetchNanniesPage(
  pageSize: number,
  cursor: Cursor,
  sortBy: SortBy,
  sortDirection: SortDirection,
  filter: Filter
): Promise<NanniesPageResult> {
  let baseQuery;
  let orderField: SortBy;

  switch (filter) {
    case 'Less than 17$':
      orderField = 'price_per_hour';
      baseQuery = query(
        ref(db, 'nannies'),
        orderByChild(orderField),
        endAt(16.99)
      );
      break;

    case 'Greater than 17$':
      orderField = 'price_per_hour';
      baseQuery = query(
        ref(db, 'nannies'),
        orderByChild(orderField),
        startAt(17)
      );
      break;

    case 'Popular':
      orderField = 'rating';
      baseQuery = query(
        ref(db, 'nannies'),
        orderByChild(orderField),
        startAt(4.7)
      );
      break;

    case 'Not popular':
      orderField = 'rating';
      baseQuery = query(
        ref(db, 'nannies'),
        orderByChild(orderField),
        endAt(4.6999)
      );
      break;

    case 'Show all':
    default:
      orderField = sortBy;
      baseQuery = query(ref(db, 'nannies'), orderByChild(orderField));
      break;
  }

  let finalQuery;

  if (!cursor) {
    finalQuery =
      sortDirection === 'A to Z'
        ? query(baseQuery, limitToFirst(pageSize))
        : query(baseQuery, limitToLast(pageSize));
  } else {
    finalQuery =
      sortDirection === 'A to Z'
        ? query(
            baseQuery,
            startAt(cursor.value, cursor.key),
            limitToFirst(pageSize + 1)
          )
        : query(
            baseQuery,
            endAt(cursor.value, cursor.key),
            limitToLast(pageSize + 1)
          );
  }

  const snap = await get(finalQuery);

  if (!snap.exists()) {
    return { nannies: [], nextCursor: null };
  }

  const nannies: NannyWithId[] = [];

  snap.forEach(child => {
    const data = child.val();

    nannies.push({
      id: child.key!,
      ...data,
      price_per_hour: Number(data.price_per_hour),
      rating: Number(data.rating),
    });
  });

  if (cursor) {
    if (sortDirection === 'A to Z') {
      nannies.shift();
    } else {
      nannies.pop();
    }
  }

  if (sortDirection === 'Z to A') {
    nannies.reverse();
  }

  const last = nannies[nannies.length - 1];

  let nextCursor: Cursor = null;

  if (last) {
    nextCursor = {
      value: last[orderField],
      key: last.id,
    };
  }

  return { nannies, nextCursor };
}
