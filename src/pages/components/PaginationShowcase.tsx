import { useState } from "react";
import { Pagination } from "../../components";
import {
  DemoCard,
  PropsTable,
} from "../../showcase/ShowcaseComponents";

export default function PaginationShowcase() {
  const [page, setPage] = useState(6);

  return (
    <div className="space-y-2.5">
      <DemoCard
        title="标准分页"
        code={`import { Pagination } from "@jackyaiwu/admin-portal";

const [page, setPage] = useState(1);

<Pagination
  total={240}
  page={page}
  pageSize={20}
  onPageChange={setPage}
/>`}
      >
        <div className="rounded-xl border border-line bg-surface p-4">
          <Pagination
            total={240}
            page={page}
            pageSize={20}
            onPageChange={setPage}
          />
        </div>
      </DemoCard>

      <PropsTable
        title="Pagination Props"
        rows={[
          { name: "total", type: "number", required: true, description: "数据总条数（<= 0 时不渲染）" },
          { name: "page", type: "number", required: true, description: "当前页码（从 1 开始）" },
          { name: "pageSize", type: "number", required: true, description: "每页条数" },
          { name: "onPageChange", type: "(page: number) => void", required: true, description: "页码切换回调" },
        ]}
      />
    </div>
  );
}
