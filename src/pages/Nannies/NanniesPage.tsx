// import { useState, useEffect } from "react";
// import type { NannyWithId } from "../../types/nanny";
// import { fetchNanniesPage } from "../../services/firebase/nanniesApi";
// import styles from "./NanniesPage.module.css";
// import { Container } from "@/layouts/Container/Container";
// import { NanniesCard } from "@/components/NanniesCard/NannyCard";
// import { Button } from "@/components/Button/Button";
// import { FilterDropdown } from "@/components/FilterDropdown/FilterDropdown";
// import { type FilterOption } from "@/constants/filterOption";

// const PAGE_SIZE = 3;

// export default function NanniesPage() {

//   const [nannies, setNannies] = useState<NannyWithId[]>([]);
//   const [nextCursor, setNextCursor] = useState<string | number | null>(null);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const [hasMore, setHasMore] = useState(true);
//   const [filter, setFilter] = useState<FilterOption>("A to Z");

//   function getQueryParams(filter: FilterOption) {
//     switch (filter) {
//       case "A to Z":
//         return {
//           sortBy: "name" as const,
//           sortDirection: "A to Z" as const,
//           filter: "Show all" as const,
//         };

//       case "Z to A":
//         return {
//           sortBy: "name" as const,
//           sortDirection: "Z to A" as const,
//           filter: "Show all" as const,
//         };

//       case "Less than 17$":
//         return {
//           sortBy: "price_per_hour" as const,
//           sortDirection: "A to Z" as const,
//           filter: "Less than 17$" as const,
//         };

//       case "Greater than 17$":
//         return {
//           sortBy: "price_per_hour" as const,
//           sortDirection: "A to Z" as const,
//           filter: "Greater than 17$" as const,
//         };

//       case "Popular":
//         return {
//           sortBy: "rating" as const,
//           sortDirection: "Z to A" as const,
//           filter: "Popular" as const,
//         };

//       case "Not popular":
//         return {
//           sortBy: "rating" as const,
//           sortDirection: "A to Z" as const,
//           filter: "Not popular" as const,
//         };

//       case "Show all":
//       default:
//         return {
//           sortBy: "name" as const,
//           sortDirection: "A to Z" as const,
//           filter: "Show all" as const,
//         };
//     }
//   }

//   useEffect(() => {
//     void loadFirstPage();
//   }, [filter]);

//   async function loadFirstPage() {
//     setIsLoading(true);
//     setError(null);
//     setNannies([]);
//     setNextCursor(null);
//     setHasMore(true);

//     const params = getQueryParams(filter);

//     try {
//       const res = await fetchNanniesPage(
//         PAGE_SIZE,
//         null,
//         params.sortBy,
//         params.sortDirection,
//         params.filter
//       );

//       setNannies(res.nannies);
//       setNextCursor(res.nextCursor);
//       setHasMore(res.nannies.length === PAGE_SIZE);
//     } catch (error) {
//       console.error(error);
//       setError("Failed to load nannies");
//       setHasMore(false);
//     } finally {
//       setIsLoading(false);
//     }
//   }

//   async function loadMore() {
//     if (!hasMore || isLoading) return;

//     setIsLoading(true);
//     setError(null);

//     const params = getQueryParams(filter);

//     try {
//       const res = await fetchNanniesPage(
//         PAGE_SIZE,
//         nextCursor,
//         params.sortBy,
//         params.sortDirection,
//         params.filter
//       );

//       setNannies((prev) => [...prev, ...res.nannies]);
//       setNextCursor(res.nextCursor);
//       setHasMore(res.nannies.length === PAGE_SIZE);
//     } catch (error) {
//       console.error(error);
//       setError("Failed to load more nannies");
//     } finally {
//       setIsLoading(false);
//     }
//   }

//   return (
//     <section className={styles.section}>
//       <Container>
//         <p className={styles.filters}>Filters</p>

//         <FilterDropdown
//           value={filter}
//           onChange={(value) => {
//             setFilter(value);
//           }}
//         />

//         {error && <div className={styles.error}>{error}</div>}

//         <ul className={styles.list}>
//           {nannies.map((nanny) => (
//             <li key={nanny.id} className={styles.nannyCard}>
//               <NanniesCard nanny={nanny} />
//             </li>
//           ))}
//         </ul>

//         {!error && nannies.length === 0 && !isLoading && (
//           <div className={styles.error}>No nannies found</div>
//         )}

//         <div className={styles.buttonContainer}>
//           <Button
//             onClick={loadMore}
//             disabled={!hasMore || isLoading}
//             variant="primary"
//           >
//             {isLoading ? "Loading..." : hasMore ? "Load more" : "No more"}
//           </Button>
//         </div>
//       </Container>
//     </section>
//   );
// }

import { useState, useEffect } from 'react';
import type { NannyWithId } from '../../types/nanny';
import {
  fetchNanniesPage,
  type Cursor,
} from '../../services/firebase/nanniesApi';
import styles from './NanniesPage.module.css';
import { Container } from '@/layouts/Container/Container';
import { NanniesCard } from '@/components/NanniesCard/NannyCard';
import { Button } from '@/components/Button/Button';
import { FilterDropdown } from '@/components/FilterDropdown/FilterDropdown';
import { type FilterOption } from '@/constants/filterOption';

const PAGE_SIZE = 3;

export default function NanniesPage() {
  const [nannies, setNannies] = useState<NannyWithId[]>([]);
  const [nextCursor, setNextCursor] = useState<Cursor>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [filter, setFilter] = useState<FilterOption>('A to Z');

  function getQueryParams(filter: FilterOption) {
    switch (filter) {
      case 'A to Z':
        return {
          sortBy: 'name' as const,
          sortDirection: 'A to Z' as const,
          filter: 'Show all' as const,
        };

      case 'Z to A':
        return {
          sortBy: 'name' as const,
          sortDirection: 'Z to A' as const,
          filter: 'Show all' as const,
        };

      case 'Less than 17$':
        return {
          sortBy: 'price_per_hour' as const,
          sortDirection: 'A to Z' as const,
          filter: 'Less than 17$' as const,
        };

      case 'Greater than 17$':
        return {
          sortBy: 'price_per_hour' as const,
          sortDirection: 'A to Z' as const,
          filter: 'Greater than 17$' as const,
        };

      case 'Popular':
        return {
          sortBy: 'rating' as const,
          sortDirection: 'Z to A' as const,
          filter: 'Popular' as const,
        };

      case 'Not popular':
        return {
          sortBy: 'rating' as const,
          sortDirection: 'A to Z' as const,
          filter: 'Not popular' as const,
        };

      case 'Show all':
      default:
        return {
          sortBy: 'name' as const,
          sortDirection: 'A to Z' as const,
          filter: 'Show all' as const,
        };
    }
  }

  useEffect(() => {
    void loadFirstPage();
  }, [filter]);

  async function loadFirstPage() {
    setIsLoading(true);
    setError(null);
    setNannies([]);
    setNextCursor(null);
    setHasMore(true);

    const params = getQueryParams(filter);

    try {
      const res = await fetchNanniesPage(
        PAGE_SIZE,
        null,
        params.sortBy,
        params.sortDirection,
        params.filter
      );

      setNannies(res.nannies);
      setNextCursor(res.nextCursor);
      setHasMore(res.nannies.length === PAGE_SIZE && res.nextCursor !== null);
    } catch (error) {
      console.error(error);
      setError('Failed to load nannies');
      setHasMore(false);
    } finally {
      setIsLoading(false);
    }
  }

  async function loadMore() {
    if (!hasMore || isLoading || !nextCursor) return;

    setIsLoading(true);
    setError(null);

    const params = getQueryParams(filter);

    try {
      const res = await fetchNanniesPage(
        PAGE_SIZE,
        nextCursor,
        params.sortBy,
        params.sortDirection,
        params.filter
      );

      setNannies(prev => [...prev, ...res.nannies]);
      setNextCursor(res.nextCursor);
      setHasMore(res.nannies.length === PAGE_SIZE && res.nextCursor !== null);
    } catch (error) {
      console.error(error);
      setError('Failed to load more nannies');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className={styles.section}>
      <Container>
        <p className={styles.filters}>Filters</p>

        <FilterDropdown
          value={filter}
          onChange={value => {
            setFilter(value);
          }}
        />

        {error && <div className={styles.error}>{error}</div>}

        <ul className={styles.list}>
          {nannies.map(nanny => (
            <li key={nanny.id} className={styles.nannyCard}>
              <NanniesCard nanny={nanny} />
            </li>
          ))}
        </ul>

        {!error && nannies.length === 0 && !isLoading && (
          <div className={styles.error}>No nannies found</div>
        )}

        <div className={styles.buttonContainer}>
          <Button
            onClick={loadMore}
            disabled={!hasMore || isLoading}
            variant="primary">
            {isLoading ? 'Loading...' : hasMore ? 'Load more' : 'No more'}
          </Button>
        </div>
      </Container>
    </section>
  );
}
