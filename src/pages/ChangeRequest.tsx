import { useState, useEffect } from "react";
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
import api from "@/api";
import { toast } from "sonner";

const ChangeRequest = () => {
  const [requests, setRequests] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        setLoading(true);
        const res = await api.get("/api/change-requests");

        const cleanedData = Array.isArray(res.data)
          ? res.data
          : Array.isArray(res.data.data)
          ? res.data.data
          : [];

        setRequests(cleanedData);
      } catch (err) {
        console.error(err);
        toast.error("Gagal memuat daftar Change Request");
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  const statusFilter = searchParams.get("status") || "";
  const safeRequests = Array.isArray(requests) ? requests : [];

  let filteredRequests = safeRequests.filter((req) =>
    JSON.stringify(req).toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (statusFilter) {
    filteredRequests = filteredRequests.filter(
      (req) => req.status === statusFilter
    );
  }

  const getStatusBadge = (status) => {
    const variants = {
      Submitted: { color: "bg-blue-100 text-blue-800", label: "Submitted" },
      Inspected: { color: "bg-yellow-100 text-yellow-800", label: "Inspected" },
      Approved: { color: "bg-green-100 text-green-800", label: "Approved" },
      Scheduled: { color: "bg-purple-100 text-purple-800", label: "Scheduled" },
      Implemented: { color: "bg-gray-100 text-gray-800", label: "Implemented" },
    };

    const variant = variants[status] || variants.Submitted;

    return <Badge className={`${variant.color} border-0`}>{variant.label}</Badge>;
  };

  const getRiskBadge = (risk) => {
    if (!risk)
      return <span className="text-sm text-muted-foreground">-</span>;

    const variants = {
      Low: "bg-green-100 text-green-800",
      Medium: "bg-yellow-100 text-yellow-800",
      High: "bg-red-100 text-red-800",
    };

    return <Badge className={`${variants[risk]} border-0`}>{risk}</Badge>;
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-5xl font-bold" style={{ color: "#253040" }}>
          Daftar Laporan
        </h1>
      </div>

      <Card className="bg-white border border-gray-200 shadow-sm">
        <div className="p-6 border-b border-gray-200 bg-gray-50/50">
          <div className="flex gap-3">
            <div className="relative flex-1 border border-gray-300 rounded-lg overflow-hidden bg-white">
              <Search
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <Input
                placeholder="Cari aset..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 py-3 border-0 focus-visible:ring-0 bg-white text-sm"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto border-t border-gray-200">
          <Table>
            <TableHeader>
              <TableRow className="bg-[#3d4f65] hover:bg-[#3d4f65] border-b border-gray-300">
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
              {loading ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-6">
                    Memuat data...
                  </TableCell>
                </TableRow>
              ) : filteredRequests.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-6 text-muted-foreground">
                    Tidak ada data.
                  </TableCell>
                </TableRow>
              ) : (
                filteredRequests.map((request) => (
                  <TableRow
                    key={request.id}
                    className="border-b border-gray-200 hover:bg-gray-50/50"
                  >
                    <TableCell className="font-medium py-4 text-sm">
                      {request.id}
                    </TableCell>
                    <TableCell className="py-4 text-sm">
                      {request.jenisPerubahan}
                    </TableCell>
                    <TableCell className="py-4 text-sm">
                      {request.kategoriTerdampak}
                    </TableCell>
                    <TableCell className="py-4 text-sm">
                      {request.asetTerdampak}
                    </TableCell>
                    <TableCell className="py-4">
                      {getStatusBadge(request.status)}
                    </TableCell>
                    <TableCell className="py-4">
                      {getRiskBadge(request.resiko)}
                    </TableCell>
                    <TableCell className="py-4 text-sm">
                      {request.jadwal || "-"}
                    </TableCell>
                    <TableCell className="py-4 text-sm">
                      {request.tanggalDiterima}
                    </TableCell>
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
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
};

export default ChangeRequest;