import { Await, useLoaderData } from "react-router";
import EmptyAdminCommentsDashboard from "../../Empty/EmptyAdminCommentsDashboard";
import AdminCommentItem from "../elements/AdminCommentItem";
import { Suspense } from "react";

function AdminComments() {
  const users = useLoaderData();

  return (
    <section className="relative space-y-5 animate-fadeIn">
      <h1 className="text-3xl max-sm:text-2xl font-bold text-text-primary">
        Comments Management
      </h1>

      <div className="rounded-xl bg-input-bg p-5 max-sm:p-4">
        <p className="text-text-secondary max-sm:text-xs">
          View, moderate and manage user comments across the platform.
        </p>
      </div>

      <Suspense
        fallback={Array.from({ length: 5 }).map((item) => (
          <div className="w-full bg-red-50"></div>
        ))}
      >
        <Await resolve={users}>
          {(resolvedUsers) => (
            <div className="w-full overflow-x-auto">
              <table className="w-full">
                <thead className="bg-input-bg border-b border-input-border text-text-primary">
                  <tr className="text-left">
                    <th className="px-3 py-2.5">User</th>
                    <th className="px-3 py-2.5">Comment</th>
                    <th className="px-3 py-2.5 max-lg:hidden">Content</th>
                    <th className="px-3 py-2.5 text-center">Spoiler</th>
                    <th className="px-3 py-2.5 max-lg:hidden">Date</th>
                    <th className="px-3 py-2.5 text-center">Operation</th>
                  </tr>
                </thead>

                <tbody className="text-text-secondary text-sm">
                  {users.map((item) => {
                    return <AdminCommentItem {...item} />;
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Await>
      </Suspense>

      {users.length === 0 && <EmptyAdminCommentsDashboard />}
    </section>
  );
}
export default AdminComments;
