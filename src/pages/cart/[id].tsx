export default function Cart({ params }: { params: any }) {
  return <div>Hello from Cart {params.id}</div>
}

export function getServerSideProps(context: any) {
  return {
    props: {
      params: context.params,
    },
  }
}
