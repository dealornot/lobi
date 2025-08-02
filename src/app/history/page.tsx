'use client';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";

export default function HistoryPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>История отчётов</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Дата</TableHead>
              <TableHead>Тип</TableHead>
              <TableHead>Статус</TableHead>
              <TableHead>Download PDF</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {/* Example row */}
            <TableRow>
              <TableCell>2024-07-26</TableCell>
              <TableCell>AML Check</TableCell>
              <TableCell>Completed</TableCell>
              <TableCell>
                <Button variant="outline">Download</Button>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
