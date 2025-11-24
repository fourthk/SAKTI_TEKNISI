import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, MoreVertical } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Pagination } from "@/components/Pagination";

const ChangeRequest = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const requests = [
    {
      id: "CR-2024-001",
      jenisPerubahan: "Update Server",
      kategoriTerdampak: "Hardware",
      asetTerdampak: "Server Aplikasi",
      status: "Submitted",
      resiko: "",
      jadwal: "",
      tanggalDiterima: "2024-01-15",
    },
    {
      id: "CR-2024-002",
      jenisPerubahan: "Instalasi Software",
      kategoriTerdampak: "Software",
      asetTerdampak: "PC Admin",
      status: "Reviewed",
      resiko: "Low",
      jadwal: "",
      tanggalDiterima: "2024-01-14",
    },
    {
      id: "CR-2024-003",
      jenisPerubahan: "Penggantian Hardware",
      kategoriTerdampak: "Network",
      asetTerdampak: "Switch Network",
      status: "Approved",
      resiko: "Medium",
      jadwal: "2024-01-20",
      tanggalDiterima: "2024-01-13",
    },
    {
      id: "CR-2024-004",
      jenisPerubahan: "Konfigurasi Jaringan",
      kategoriTerdampak: "Network",
      asetTerdampak: "Router Core",
      status: "Scheduled",
      resiko: "High",
      jadwal: "2024-01-18",
      tanggalDiterima: "2024-01-12",
    },
    {
      id: "CR-2024-005",
      jenisPerubahan: "Maintenance Rutin",
      kategoriTerdampak: "Hardware",
      asetTerdampak: "Database Server",
      status: "Implementing",
      resiko: "Low",
      jadwal: "2024-01-10",
      tanggalDiterima: "2024-01-08",
    },
    {
      id: "CR-2024-006",
      jenisPerubahan: "Update Firmware",
      kategoriTerdampak: "Network",
      asetTerdampak: "Firewall",
      status: "Completed",
      resiko: "Medium",
      jadwal: "2024-01-09",
      tanggalDiterima: "2024-01-07",
    },
    {
      id: "CR-2024-007",
      jenisPerubahan: "Instalasi Hardware",
      kategoriTerdampak: "Hardware",
      asetTerdampak: "UPS Backup",
      status: "Failed",
      resiko: "Low",
      jadwal: "2024-01-08",
      tanggalDiterima: "2024-01-06",
    },
  ];

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { color: string; label: string }> = {
      Submitted: { color: "bg-blue-100 text-blue-800", label: "Submitted" },
      Inspected: { color: "bg-yellow-100 text-yellow-800", label: "Inspected" },
      Approved: { color: "bg-green-100 text-green-800", label: "Approved" },
      Scheduled: { color: "bg-purple-100 text-purple-800", label: "Scheduled" },
      Implemented: { color: "bg-gray-100 text-gray-800", label: "Implemented" },
    };
    const variant = variants[status] || variants.Submitted;
    return (
      <Badge className={`${variant.color} border-0`}>
        {variant.label}
      </Badge>
    );
  };

  const getRiskBadge = (risk: string) => {
    if (!risk) return <span className="text-sm text-muted-foreground">-</span>;
    const variants: Record<string, string> = {
      Low: "bg-green-100 text-green-800",
      Medium: "bg-yellow-100 text-yellow-800",
      High: "bg-red-100 text-red-800",
    };
    return (
      <Badge className={`${variants[risk]} border-0`}>
        {risk}
      </Badge>
    );
  };

  const statusFilter = searchParams.get("status");
  
  let filteredRequests = requests.filter((req) =>
    Object.values(req).some((value) =>
      value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  if (statusFilter) {
    filteredRequests = filteredRequests.filter((req) => req.status === statusFilter);
  }

  const totalPages = Math.ceil(filteredRequests.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedRequests = filteredRequests.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-5xl font-bold" style={{ color: "#253040" }}>
          Daftar Laporan
        </h1>
      </div>

      <Card className="bg-white border border-gray-200 shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <div className="flex gap-3">
            <div className="relative flex-1 border-2 border-primary rounded-lg overflow-hidden bg-gray-50">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                placeholder="Lakukan pencarian"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 py-3 border-0 focus-visible:ring-0 bg-gray-50 text-sm"
              />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-[180px] border-2 border-primary bg-primary text-white hover:bg-primary/90 py-3 rounded-lg">
                <SelectValue placeholder="Semua Status" />
              </SelectTrigger>
              <SelectContent className="bg-popover border border-gray-300 z-50">
                <SelectItem value="all" className="text-foreground">Semua Status</SelectItem>
                <SelectItem value="Submitted" className="text-foreground">Submitted</SelectItem>
                <SelectItem value="Reviewed" className="text-foreground">Reviewed</SelectItem>
                <SelectItem value="Approved" className="text-foreground">Approved</SelectItem>
                <SelectItem value="Scheduled" className="text-foreground">Scheduled</SelectItem>
                <SelectItem value="Implementing" className="text-foreground">Implementing</SelectItem>
                <SelectItem value="Completed" className="text-foreground">Completed</SelectItem>
                <SelectItem value="Failed" className="text-foreground">Failed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-primary hover:bg-primary border-0">
                <TableHead className="text-white font-semibold py-4 text-sm">Request ID</TableHead>
                <TableHead className="text-white font-semibold py-4 text-sm">Jenis Perubahan</TableHead>
                <TableHead className="text-white font-semibold py-4 text-sm">Kategori Terdampak</TableHead>
                <TableHead className="text-white font-semibold py-4 text-sm">Aset Terdampak</TableHead>
                <TableHead className="text-white font-semibold py-4 text-sm">Status</TableHead>
                <TableHead className="text-white font-semibold py-4 text-sm">Resiko</TableHead>
                <TableHead className="text-white font-semibold py-4 text-sm">Jadwal Implementasi</TableHead>
                <TableHead className="text-white font-semibold py-4 text-sm">Tanggal Diterima</TableHead>
                <TableHead className="text-right text-white font-semibold py-4 text-sm">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedRequests.map((request) => (
                <TableRow key={request.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <TableCell className="font-medium py-4 text-sm">{request.id}</TableCell>
                  <TableCell className="py-4 text-sm">{request.jenisPerubahan}</TableCell>
                  <TableCell className="py-4 text-sm">{request.kategoriTerdampak}</TableCell>
                  <TableCell className="py-4 text-sm">{request.asetTerdampak}</TableCell>
                  <TableCell className="py-4">{getStatusBadge(request.status)}</TableCell>
                  <TableCell className="py-4">{getRiskBadge(request.resiko)}</TableCell>
                  <TableCell className="py-4 text-sm">
                    {request.jadwal || <span className="text-muted-foreground">-</span>}
                  </TableCell>
                  <TableCell className="py-4 text-sm">{request.tanggalDiterima}</TableCell>
                  <TableCell className="text-right py-4">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreVertical size={16} />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-popover border-2 border-primary/30">
                        <DropdownMenuItem 
                          onClick={() => navigate(`/change-request/${request.id}`)}
                          className="text-foreground cursor-pointer"
                        >
                          Detail
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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

export default ChangeRequest;