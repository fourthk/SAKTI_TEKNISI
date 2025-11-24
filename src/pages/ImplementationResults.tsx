import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search } from "lucide-react";
import { Pagination } from "@/components/Pagination";

const ImplementationResults = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const results = [
    {
      id: "IMP-2024-001",
      requestId: "CR-2024-005",
      jenisPerubahan: "Maintenance Rutin",
      asetTerdampak: "Database Server",
      teknisi: "Tim C (Ahmad, Budi)",
      status: "Completed",
      tanggalImplementasi: "2024-01-11",
      durasi: "6 jam",
      catatan: "Maintenance selesai tanpa gangguan, sistem berjalan normal",
      foto: "4 foto",
    },
    {
      id: "IMP-2024-002",
      requestId: "CR-2024-006",
      jenisPerubahan: "Update Software",
      asetTerdampak: "Firewall",
      teknisi: "Tim A (Dedi, Eko)",
      status: "Failed",
      tanggalImplementasi: "2024-01-09",
      durasi: "3 jam",
      catatan: "Update gagal karena kompatibilitas, perlu rollback",
      foto: "2 foto",
    },
    {
      id: "IMP-2024-003",
      requestId: "CR-2024-007",
      jenisPerubahan: "Instalasi Hardware",
      asetTerdampak: "UPS Backup",
      teknisi: "Tim B (Fajar, Galih)",
      status: "Completed",
      tanggalImplementasi: "2024-01-08",
      durasi: "5 jam",
      catatan: "Instalasi berhasil, testing berjalan baik",
      foto: "6 foto",
    },
  ];

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      Completed: "bg-green-100 text-green-800",
      Failed: "bg-red-100 text-red-800",
    };
    return (
      <Badge className={`${variants[status]} border-0`}>
        {status}
      </Badge>
    );
  };

  const filteredResults = results.filter((result) =>
    Object.values(result).some((value) =>
      value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const totalPages = Math.ceil(filteredResults.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedResults = filteredResults.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div>
      <h1 className="text-5xl font-bold mb-8" style={{ color: "#253040" }}>
        Hasil Implementasi
      </h1>

      <Card className="bg-white border border-gray-200 shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <div className="relative border-2 border-primary rounded-lg overflow-hidden bg-gray-50">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <Input
              placeholder="Lakukan pencarian"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 py-3 border-0 focus-visible:ring-0 bg-gray-50 text-sm"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-primary hover:bg-primary border-0">
                <TableHead className="text-white font-semibold py-4 text-sm">Implementasi ID</TableHead>
                <TableHead className="text-white font-semibold py-4 text-sm">Request ID</TableHead>
                <TableHead className="text-white font-semibold py-4 text-sm">Jenis Perubahan</TableHead>
                <TableHead className="text-white font-semibold py-4 text-sm">Aset Terdampak</TableHead>
                <TableHead className="text-white font-semibold py-4 text-sm">Teknisi Bertugas</TableHead>
                <TableHead className="text-white font-semibold py-4 text-sm">Status</TableHead>
                <TableHead className="text-white font-semibold py-4 text-sm">Tanggal Implementasi</TableHead>
                <TableHead className="text-white font-semibold py-4 text-sm">Durasi</TableHead>
                <TableHead className="text-white font-semibold py-4 text-sm">Catatan</TableHead>
                <TableHead className="text-white font-semibold py-4 text-sm">Foto</TableHead>
                <TableHead className="text-right text-white font-semibold py-4 text-sm">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedResults.map((result) => (
                <TableRow key={result.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <TableCell className="font-medium py-4 text-sm">{result.id}</TableCell>
                  <TableCell className="py-4 text-sm">{result.requestId}</TableCell>
                  <TableCell className="py-4 text-sm">{result.jenisPerubahan}</TableCell>
                  <TableCell className="py-4 text-sm">{result.asetTerdampak}</TableCell>
                  <TableCell className="py-4 text-sm">{result.teknisi}</TableCell>
                  <TableCell className="py-4">{getStatusBadge(result.status)}</TableCell>
                  <TableCell className="py-4 text-sm whitespace-nowrap">{result.tanggalImplementasi}</TableCell>
                  <TableCell className="py-4 text-sm">{result.durasi}</TableCell>
                  <TableCell className="py-4 text-sm max-w-xs truncate">{result.catatan}</TableCell>
                  <TableCell className="py-4 text-sm">{result.foto}</TableCell>
                  <TableCell className="text-right py-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => navigate(`/implementation-results/${result.id}`)}
                    >
                      Detail
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <Pagination 
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </Card>
    </div>
  );
};

export default ImplementationResults;