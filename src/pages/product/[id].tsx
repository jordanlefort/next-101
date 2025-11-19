export default function Product({ params }: { params: any }) {
  return <div>Hello from product {params.id}</div>
}

export function getServerSideProps(context: any) {
  return {
    props: {
      params: context.params,
    },
  }
}
