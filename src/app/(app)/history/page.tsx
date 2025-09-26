import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { alertHistory } from '@/lib/data';

export default function HistoryPage() {
  return (
    <div>
        <div className="mb-8">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Alert History</h1>
            <p className="mt-3 text-lg text-muted-foreground">A log of all SOS alerts sent from your device.</p>
        </div>
        <Card>
            <CardHeader>
                <CardTitle>SOS Alerts</CardTitle>
                <CardDescription>Review past emergency alerts.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead className="w-[150px]">Date</TableHead>
                        <TableHead className="w-[150px]">Time</TableHead>
                        <TableHead>Location</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {alertHistory.map((alert) => (
                        <TableRow key={alert.id}>
                            <TableCell className="font-medium">{alert.date}</TableCell>
                            <TableCell>{alert.time}</TableCell>
                            <TableCell>{alert.location}</TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    </div>
  );
}
