import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { Button } from 'primereact/button'
import { getBooks, deleteBook } from '../actions'

function App () {
  const dispatch = useDispatch()
  const books = useSelector(state => state.book.bookList)

  const [page, setPage] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [sortField, setSortField] = useState(null)
  const [sortOrder, setSortOrder] = useState(null)

  useEffect(() => {
    dispatch(getBooks('', page, pageSize, sortField, sortOrder))
  }, [dispatch, page, pageSize, sortField, sortOrder])

  const onDelete = (rowData) => {
    dispatch(deleteBook(
      rowData.id,
      '',
      page,
      pageSize,
      sortField,
      sortOrder
    ))
  }

  const deleteButtonTemplate = (rowData) => {
    return (
      <Button
        icon="pi pi-trash"
        className="p-button-danger p-button-sm"
        onClick={() => onDelete(rowData)}
      />
    )
  }

  return (
    <div className="p-m-4">
      <h2>Books</h2>

      <DataTable
        value={books}
        paginator
        rows={pageSize}
        onPage={(e) => {
          setPage(e.page)
          setPageSize(e.rows)
        }}
        lazy
        sortField={sortField}
        sortOrder={sortOrder}
        onSort={(e) => {
          setSortField(e.sortField)
          setSortOrder(e.sortOrder)
        }}
      >
        <Column field="id" header="ID" sortable />
        <Column field="title" header="Title" sortable />
        <Column field="content" header="Content" />
        <Column
          header="Actions"
          body={deleteButtonTemplate}
        />
      </DataTable>
    </div>
  )
}

export default App