import React from "react";

function Pagination({ totalPages, currentPage, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className="pagination">
      {[...Array(totalPages)].map((_, index) => {
        const pageNum = index + 1;
        return (
          <button
            key={pageNum}
            onClick={() => onPageChange(pageNum)}
            className={pageNum === currentPage ? "active" : ""}
          >
            {pageNum}
          </button>
        );
      })}
    </div>
  );
}

export default Pagination;
