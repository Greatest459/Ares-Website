export type SubsystemTone = 'red' | 'orange' | 'gold';

export interface RobotSubsystem {
  id: string;
  name: string;
  /** Concise editable explanation shown next to the arrow */
  summary: string;
  /** Side where the desktop callout sits */
  side: 'left' | 'right';
  /** Vertical order slot on its side (0 = top, 1 = middle, 2 = bottom) */
  slot: 0 | 1 | 2;
  /** Target point inside the square robot image (0–100 percentage) */
  targetX: number;
  targetY: number;
  /** Accent register from the ARES red/orange/gold palette */
  tone: SubsystemTone;
}

/**
 * Editable robot subsystem annotations mapped directly to /images/robot.png.
 * Adjust targetX/targetY (0–100% inside the photo), names, or summaries anytime.
 */
export const ROBOT_SUBSYSTEMS: RobotSubsystem[] = [
  {
    id: 'shooter',
    name: 'Dual-Wheel Flywheel Shooter',
    summary:
      'Twin treaded flywheels powered by a direct-drive motor launch indexed game pieces.',
    side: 'left',
    slot: 0,
    targetX: 43.5,
    targetY: 39.5,
    tone: 'red',
  },
  {
    id: 'transfer',
    name: 'Elastic Band Transfer',
    summary:
      'Criss-crossed orange surgical bands grip and guide pieces cleanly to the shooter.',
    side: 'left',
    slot: 1,
    targetX: 38,
    targetY: 54.5,
    tone: 'gold',
  },
  {
    id: 'drivetrain',
    name: 'Mecanum Drivetrain',
    summary:
      'Four corner goBILDA Mecanum wheels deliver full omnidirectional strafing.',
    side: 'left',
    slot: 2,
    targetX: 12.5,
    targetY: 77,
    tone: 'orange',
  },
  {
    id: 'control-spine',
    name: 'Dual REV Hub Electronics',
    summary:
      'Vertically mounted REV Control & Expansion Hubs keep wiring compact and accessible.',
    side: 'right',
    slot: 0,
    targetX: 59.5,
    targetY: 20,
    tone: 'gold',
  },
  {
    id: 'intake',
    name: 'Active Ground Intake',
    summary:
      'Front gear-driven roller bar sweeps game elements off the floor into the bed.',
    side: 'right',
    slot: 1,
    targetX: 67.5,
    targetY: 75.5,
    tone: 'orange',
  },
];
