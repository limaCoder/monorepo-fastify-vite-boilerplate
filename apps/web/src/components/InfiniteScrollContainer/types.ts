interface InfiniteScrollContainerProps {
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  fetchNextPage: () => void;
  isLoading?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export type { InfiniteScrollContainerProps };
