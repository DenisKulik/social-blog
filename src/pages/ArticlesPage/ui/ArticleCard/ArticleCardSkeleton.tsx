import { Card, Skeleton } from "antd";
import * as cls from "./ArticleCard.module.scss";

export const ArticleCardSkeleton = () => (
  <Card
    className={cls.skeletonCard}
    cover={
      <Skeleton.Image
        active
        styles={{
          root: { display: "block", width: "100%", height: 200 },
          content: { width: "100%", height: "100%", borderRadius: 0 },
        }}
      />
    }
  >
    <Skeleton active title={{ width: "80%" }} paragraph={{ rows: 3 }} />
  </Card>
);
