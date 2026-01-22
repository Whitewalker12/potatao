import { AppLayout } from "@/components/layout/AppLayout";
import { LuxuryCard, LuxuryCardHeader, LuxuryCardTitle, LuxuryCardContent } from "@/components/ui/LuxuryCard";
import { StatusChip } from "@/components/ui/StatusChip";
import { 
  BookOpen, 
  FileText, 
  MessageSquare, 
  Calendar,
  ChevronRight,
  Clock,
  RefreshCw,
  Bell,
  CalendarSync
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { subjects, timetable } from "@/data/mockData";

export default function Academics() {
  const navigate = useNavigate();

  return (
    <AppLayout title="Academics" subtitle="Your learning hub">
      <div className="space-y-6">
        {/* Timetable Autopilot Visual */}
        <LuxuryCard hoverable={false} className="animate-fade-in">
          <div className="flex items-center gap-2 mb-4">
            <CalendarSync className="w-4 h-4 text-gold" />
            <span className="micro-label">Timetable Autopilot</span>
          </div>
          <div className="flex items-center justify-center gap-4 py-4">
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                <RefreshCw className="w-5 h-5 text-gold" />
              </div>
              <span className="text-[10px] text-muted-foreground">Change</span>
            </div>
            <div className="w-8 h-px bg-gradient-to-r from-gold/50 to-gold/20" />
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                <Bell className="w-5 h-5 text-gold" />
              </div>
              <span className="text-[10px] text-muted-foreground">Notify</span>
            </div>
            <div className="w-8 h-px bg-gradient-to-r from-gold/50 to-gold/20" />
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                <Calendar className="w-5 h-5 text-gold" />
              </div>
              <span className="text-[10px] text-muted-foreground">Update</span>
            </div>
          </div>
          <p className="text-xs text-center text-muted-foreground">
            Schedule changes sync automatically to your calendar
          </p>
        </LuxuryCard>

        {/* Today's Classes */}
        <div>
          <h2 className="font-serif text-lg text-foreground mb-3">Today's Schedule</h2>
          <div className="space-y-3">
            {timetable.map((classItem, index) => (
              <LuxuryCard key={classItem.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.05}s` }}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <p className="text-sm font-medium text-gold">{classItem.time}</p>
                      <p className="text-[10px] text-muted-foreground">{classItem.endTime}</p>
                    </div>
                    <div className="w-px h-10 bg-gold-soft/20" />
                    <div>
                      <p className="font-medium text-foreground">{classItem.subject}</p>
                      <p className="text-xs text-muted-foreground">{classItem.room} • {classItem.instructor}</p>
                    </div>
                  </div>
                </div>
              </LuxuryCard>
            ))}
          </div>
        </div>

        {/* Subjects Grid */}
        <div>
          <h2 className="font-serif text-lg text-foreground mb-3">Subjects</h2>
          <div className="grid grid-cols-1 gap-4">
            {subjects.map((subject, index) => (
              <LuxuryCard 
                key={subject.id} 
                onClick={() => navigate(`/academics/${subject.id}`)}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <LuxuryCardHeader>
                  <div>
                    <h3 className="font-serif text-lg text-foreground">{subject.name}</h3>
                    <p className="text-xs text-muted-foreground">{subject.code} • {subject.instructor}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </LuxuryCardHeader>
                
                <div className="flex items-center gap-6 mt-4">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{subject.resources}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{subject.assignments}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{subject.discussions}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gold-soft/10">
                  <div className="flex items-center gap-4">
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Attendance</p>
                      <p className="text-sm font-medium text-foreground">{subject.attendance}%</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Grade</p>
                      <p className="text-sm font-medium text-gold">{subject.grade}</p>
                    </div>
                  </div>
                  <StatusChip variant={subject.attendance >= 85 ? "quiet" : subject.attendance >= 75 ? "moderate" : "busy"} size="sm">
                    {subject.credits} Credits
                  </StatusChip>
                </div>
              </LuxuryCard>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
