import Link from "next/link";

export default function NotFound() {
  return (
    <section className="notfound">
      <p className="notfound-code">404</p>
      <p>찾는 페이지가 여기에 없습니다.</p>
      <Link href="/">← Writing으로 돌아가기</Link>
    </section>
  );
}
