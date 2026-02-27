export default function Footer() {
    return (
        <footer className="border-t border-[rgba(212,175,119,0.1)] bg-[rgba(15,23,42,0.6)] backdrop-blur-sm">
            <div className="max-w-[1440px] mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-xs text-[#64748B]">
                    Visualização inspirada em{" "}
                    <span className="text-[#94A3B8]">Chris Harrison</span> • Dados{" "}
                    <a
                        href="https://www.openbible.info/labs/cross-references/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#D4AF77] hover:text-[#E8D5B0] transition-colors"
                    >
                        OpenBible.info
                    </a>{" "}
                    (CC BY 4.0)
                </p>
                <p className="text-xs text-[#475569]">
                    Arco Eterno © {new Date().getFullYear()}
                </p>
            </div>
        </footer>
    );
}
